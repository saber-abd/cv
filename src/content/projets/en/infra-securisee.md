---
titre: Secure infrastructure for a fictional SME
resume: With seventeen people, designing and building the infrastructure of an imaginary software company, with security and automation as starting rules.
type: ecole
annee: 2026-2027
equipe: 17 students, three sub-teams
role: DevOps sub-team, automation, documentation, link between teams
duree: Since October 2026
techno: [Ansible, OpenTofu / Terraform, cloud-init, nftables, pfSense, Cloudflare Tunnel, GitHub Actions, Proxmox, KVM]
ordre: 1
statut: en-cours
schema: infra-securisee
couvertureAlt: Deployment chain diagram, from the Git repository to two virtualisation platforms, then Ansible applying the same configuration everywhere.
visuels:
  - src: ../../../assets/projets/infra-securisee/hld-vue-cible.png
    alt: Overview of the target architecture, with DMZ, SaaS production, internal servers, workstations, monitoring, backup and the Paris site.
    legende: The team’s target design, before the trade-offs imposed by the shared platform.
---

## Context

A project for the information security module in my second Master’s year. The class is split into two teams, and each one designs the infrastructure of an SME it invents. The course sets three rules: segment the network, build security in from the start, and be able to rebuild everything automatically.

Our company: an online software publisher of about 200 people, with a head office in Toulouse and a branch in Paris. Everything runs on the campus hypervisors, shared with the other team and the lecturers. The presentation on 18 December 2026 went well. The project is still **ongoing**: it continues this year in the second year of the Master’s, with improvements to make.

## What I did

I am in the DevOps sub-team (seven people), paired up on one of the hypervisors. In practice:

- a first architecture of the company and the **matrix of allowed flows** between zones;
- an **Ansible hardening role** applied to every machine (key-based SSH, nftables firewall denying by default, centralised logs) and a cloud-init template;
- an **OpenTofu / Terraform** module for our hypervisor with guardrails: eight dangerous configurations are refused before anything touches the machine, because it is shared. Tested end to end on a disposable VM: boot, login, a second run with no changes, clean teardown;
- publishing a web server behind **Cloudflare Tunnel**, with no inbound port open, backed by 22 validation tests (21 passed first time, and the cause of the last one was found);
- configuring the routing and firewall VM by hand, with its test script;
- a good part of the documentation (report, architecture file, a 17-page LLD) and the team’s working rules;
- reviewing the whole team’s documents with a knowledge graph: 24 contradictions found between documents.

I also proposed the platform split the team adopted by vote, and acted as a link with the architecture sub-team and with the other team to share network ranges.

```hcl
# Guardrail: a VM cannot use an interface reserved for the other group
validation {
  condition     = alltrue([for n, v in var.vms : v.tap >= var.taps_autorises.min && v.tap <= var.taps_autorises.max])
  error_message = "Un tap de VM sort du bloc attribué à notre groupe."
}
```

## What I took from it

A first real taste of infrastructure as code on a shared, constrained platform, where a mistake affects other people. Learning to defend a choice against constraints: the ideal design had two firewalls, we kept one per site, and that had to be argued. And team habits at seventeen: a single source of truth, whoever does the work does not approve it, and tests you can rerun before saying “done”.
