"""Vérifie que les CV publiés ne contiennent plus le numéro de téléphone (python -m pytest scripts)."""
import sys
from pathlib import Path

import pymupdf

sys.path.insert(0, str(Path(__file__).parent))
from pdf_sans_tel import NUMEROS, retirer_telephone  # noqa: E402

RACINE = Path(__file__).resolve().parents[2]
SOURCES = [RACINE / "CV_France_Business.pdf", RACINE / "CV_Ireland.pdf"]


def texte(chemin: Path) -> str:
    return "".join(p.get_text() for p in pymupdf.open(chemin))


def test_numero_supprime_et_reste_intact(tmp_path):
    for src in SOURCES:
        dst = tmp_path / src.name
        assert retirer_telephone(src, dst) >= 1
        t = texte(dst)
        for n in NUMEROS:
            assert n not in t
        assert "+33" not in t
        assert "abbadi.saber03@gmail.com" in t
        assert "Saber ABBADI" in t
        assert "linkedin.com/in/saber-abbadi" in t


def test_ligne_de_contact_continue(tmp_path):
    dst = tmp_path / "fr.pdf"
    retirer_telephone(SOURCES[0], dst)
    page = pymupdf.open(dst)[0]
    debut = page.search_for("Toulouse (31)")[0]
    email = page.search_for("abbadi.saber03@gmail.com")[0]
    # L'e-mail suit directement « Toulouse (31) | » sur la même ligne, sans trou.
    assert abs(email.y0 - debut.y0) < 2
    assert email.x0 - debut.x1 < 30


def test_numero_invisible_au_rendu(tmp_path):
    """Le numéro ne doit plus être dessiné : la zone où il était affiche maintenant l'e-mail."""
    for src in SOURCES:
        dst = tmp_path / src.name
        retirer_telephone(src, dst)
        avant = pymupdf.open(src)[0]
        zone = next(r for n in NUMEROS for r in avant.search_for(n))
        apres = pymupdf.open(dst)[0]
        # Le texte qui occupe maintenant la zone de l'ancien numéro commence par l'e-mail.
        assert apres.get_textbox(zone).strip().startswith("abbadi")
        # Le rendu de la zone a changé par rapport à l'original.
        assert avant.get_pixmap(clip=zone).samples != apres.get_pixmap(clip=zone).samples
