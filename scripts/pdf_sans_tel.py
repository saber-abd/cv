"""Produit les CV publiés sur le site, sans numéro de téléphone.

Les PDF viennent de Figma : le texte est dessiné avec des polices de type 3, que la fonction de
suppression (redaction) de MuPDF ne sait pas effacer. On modifie donc directement le flux de la
page : dans le tableau TJ de la ligne de contact, chaque élément entre parenthèses est un glyphe,
dans le même ordre que les caractères de la ligne. On retire les glyphes du numéro et du séparateur
qui le suit ; la fin de la ligne se décale d'elle-même vers la gauche. Le numéro n'existe plus
nulle part dans le fichier.

    python scripts/pdf_sans_tel.py
"""
import json
import re
from pathlib import Path

import pymupdf

SEPARATEURS = " | "
RACINE = Path(__file__).resolve().parents[2]
PROJET = Path(__file__).resolve().parents[1]
# Numéros à retirer : fichier local non versionné (ne pas publier le numéro dans le dépôt).
NUMEROS = json.loads((PROJET / "_sources/garde-fous.json").read_text(encoding="utf-8"))["telephones"]
SORTIES = {
    RACINE / "CV_France_Business.pdf": PROJET / "public/pdf/CV_Saber_ABBADI_FR.pdf",
    RACINE / "CV_Ireland.pdf": PROJET / "public/pdf/CV_Saber_ABBADI_EN.pdf",
}
# Motifs sans ambiguïté (pas de retour arrière coûteux sur un flux de plusieurs Mo).
BLOC_TJ = re.compile(rb"\[((?:\((?:\\.|[^\\)])*\)|[^\]()])*)\]\s*TJ")
ELEMENT = re.compile(rb"\((?:\\.|[^\\)])*\)|-?[\d.]+")


def _lignes(page: pymupdf.Page):
    """(texte, caractères avec leur boîte) pour chaque ligne de la page."""
    for bloc in page.get_text("rawdict")["blocks"]:
        for ligne in bloc.get("lines", []):
            chars = [c for s in ligne["spans"] for c in s["chars"]]
            yield "".join(c["c"] for c in chars), chars


def _plage_a_retirer(texte: str, numero: str) -> tuple[int, int]:
    """Indices [debut, fin) des caractères à retirer : le numéro et le séparateur qui l'entoure."""
    debut = texte.find(numero)
    fin = debut + len(numero)
    if fin < len(texte):
        while fin < len(texte) and texte[fin] in SEPARATEURS:
            fin += 1
    else:  # numéro en fin de ligne : on retire le séparateur qui le précède
        while debut > 0 and texte[debut - 1] in SEPARATEURS:
            debut -= 1
    return debut, fin


def _meme_structure(texte: str, glyphes: list[bytes]) -> bool:
    """Vrai si chaque caractère correspond toujours au même glyphe, et réciproquement."""
    c2g: dict[str, bytes] = {}
    g2c: dict[bytes, str] = {}
    for c, g in zip(texte, glyphes):
        if c2g.setdefault(c, g) != g or g2c.setdefault(g, c) != c:
            return False
    return True


def _retirer_glyphes(tableau: bytes, debut: int, fin: int) -> bytes:
    """Retire du tableau TJ les glyphes d'indice [debut, fin) et les réglages d'espacement entre eux."""
    sortie: list[bytes] = []
    n = 0
    for el in ELEMENT.findall(tableau):
        if el.startswith(b"("):
            if debut <= n < fin:
                if sortie and not sortie[-1].startswith(b"("):
                    sortie.pop()  # réglage d'espacement juste avant un glyphe retiré
            else:
                sortie.append(el)
            n += 1
        else:
            sortie.append(el)
    return b" ".join(sortie)


def retirer_telephone(src: Path, dst: Path) -> int:
    """Écrit `dst`, copie de `src` sans numéro de téléphone. Renvoie le nombre de numéros retirés."""
    doc = pymupdf.open(src)
    page = doc[0]
    xref = page.get_contents()[0]
    flux = doc.xref_stream(xref)
    retires = 0
    deplacements = []  # (zone à effacer, zone à recoller, abscisse d'arrivée)
    for texte, chars in list(_lignes(page)):
        numero = next((n for n in NUMEROS if n in texte), None)
        if not numero:
            continue
        debut, fin = _plage_a_retirer(texte, numero)
        y0 = min(c["bbox"][1] for c in chars) - 2.5
        y1 = max(c["bbox"][3] for c in chars) + 3.5
        x_fin = max(c["bbox"][2] for c in chars) + 1
        p0 = chars[debut]["bbox"][0] - 0.3
        a0 = chars[fin]["bbox"][0] - 0.3 if fin < len(chars) else x_fin
        deplacements.append((pymupdf.Rect(p0, y0, x_fin, y1), pymupdf.Rect(a0, y0, x_fin, y1), p0))
        # Le bloc TJ de cette ligne est celui qui a autant de glyphes que de caractères, et dont les
        # glyphes suivent la même structure que le texte (même caractère <=> même glyphe).
        for m in BLOC_TJ.finditer(flux):
            glyphes = [e for e in ELEMENT.findall(m.group(1)) if e.startswith(b"(")]
            if len(glyphes) != len(texte) or not _meme_structure(texte, glyphes):
                continue
            nouveau = b"[" + _retirer_glyphes(m.group(1), debut, fin) + b"] TJ"
            flux = flux[: m.start()] + nouveau + flux[m.end() :]
            retires += 1
            break
    doc.update_stream(xref, flux)

    # Le texte n'est qu'une couche invisible : le dessin des lettres est fait de tracés vectoriels.
    # On efface les tracés du numéro et de la fin de ligne, puis on recolle la fin de ligne à la place
    # du numéro, copiée depuis une version de la page sans aucun texte (rien ne fuit par la copie).
    for efface, garde, x_arrivee in deplacements:
        page.add_redact_annot(efface)
        page.apply_redactions(
            images=pymupdf.PDF_REDACT_IMAGE_NONE,
            graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED,
            text=pymupdf.PDF_REDACT_TEXT_NONE,
        )
        if garde.width <= 0:
            continue
        source = pymupdf.open(src)
        sp = source[0]
        sx = sp.get_contents()[0]
        source.update_stream(sx, BLOC_TJ.sub(b"[] TJ", source.xref_stream(sx)))
        R = sp.rect
        for r in (
            pymupdf.Rect(R.x0, R.y0, R.x1, garde.y0),
            pymupdf.Rect(R.x0, garde.y1, R.x1, R.y1),
            pymupdf.Rect(R.x0, garde.y0, garde.x0, garde.y1),
            pymupdf.Rect(garde.x1, garde.y0, R.x1, garde.y1),
        ):
            sp.add_redact_annot(r)
        sp.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_REMOVE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED)
        page.show_pdf_page(pymupdf.Rect(x_arrivee, garde.y0, x_arrivee + garde.width, garde.y1), source, 0, clip=garde)

    # Le PDF est balisé : l'arbre de structure garde le texte de chaque ligne (/ActualText),
    # numéro compris. On le retire aussi, ainsi que de tout autre objet qui le contiendrait.
    for x in range(1, doc.xref_length()):
        objet = doc.xref_object(x)
        if any(n in objet for n in NUMEROS):
            for n in NUMEROS:
                objet = re.sub(re.escape(n) + r"[ |]*", "", objet)
            doc.update_object(x, objet)
        if doc.xref_is_stream(x) and any(n.encode() in (doc.xref_stream(x) or b"") for n in NUMEROS):
            raise RuntimeError(f"Numéro trouvé dans un flux inattendu (xref {x})")
    dst.parent.mkdir(parents=True, exist_ok=True)
    doc.save(dst, garbage=4, deflate=True, clean=True)
    return retires


if __name__ == "__main__":
    for src, dst in SORTIES.items():
        print(f"{src.name} -> {dst.relative_to(PROJET)} : {retirer_telephone(src, dst)} numéro(s) retiré(s)")
