<div align="center">

<img src="./assets/profile/hero.png" alt="Emad Hadid – Software Architecture, AI Automation, Backend Engineering" width="100%">

**Deutsch** · [العربية](./profile/README_AR.md)

</div>

<br>

Konzeption und technische Umsetzung digitaler Systeme mit Schwerpunkt auf Softwarearchitektur, KI-gestützter Automatisierung und Backend-Entwicklung. Der Fokus liegt auf nachvollziehbaren Systemstrukturen, klaren Schnittstellen und der Integration spezialisierter Dienste.

<br>

<img src="./assets/profile/h_focus.png" alt="01 Technical Focus" width="100%">
<img src="./assets/profile/focus.png" alt="Technischer Schwerpunkt: AI Engineering, Workflow Automation, Backend Engineering, Data und Search, Container Architecture, Application Concepts" width="100%">

<br>

<img src="./assets/profile/h_stack.png" alt="02 AI Automation Stack" width="100%">

Der Ordner [`ai-stack/`](./ai-stack/README.md) beschreibt eine containerisierte lokale Umgebung mit drei getrennten Diensten: **n8n** für Orchestrierung und Trigger, **Agent Zero** als eigenständige Agent-Laufzeit und **ComfyUI** für Bild- und Mediengenerierung, verbunden über gemeinsame Volumes.

<p align="center"><img src="./assets/diagrams/multi-agent-architecture.svg" alt="AI Automation Stack Architektur" width="92%"></p>

<sub>Die Darstellung beschreibt die konfigurierte Dienststruktur, nicht einen dauerhaft betriebenen öffentlichen Dienst.</sub>
· [Stack-Dokumentation](./ai-stack/README.md) · [Docker-Compose-Konfiguration](./ai-stack/docker-compose.yml)

<br>

<img src="./assets/profile/h_api.png" alt="03 Workflow Documentation API" width="100%">

Ein eigenständiger Dokumentations- und Suchdienst für n8n-Workflows: **FastAPI** liefert Endpunkte für Dokumentation, Suche und Kennzahlen, **SQLite mit FTS5** ermöglicht Volltextsuche über Namen, Beschreibungen, Integrationen und Tags, Indizes und Trigger halten den Suchindex synchron.

<p align="center"><img src="./assets/diagrams/microservices-architecture.svg" alt="Workflow Documentation API Architektur" width="92%"></p>

[API-Implementierung](./api_server.py) · [Datenbank](./workflow_db.py) · [Deployment](./docker-compose.yml)

<details>
<summary><b>Ablauf: n8n und ComfyUI</b></summary>

<br>

1. Ein Webhook, Zeitplan oder manueller Start löst den Workflow aus.
2. n8n übergibt den Auftrag an den ComfyUI-Endpunkt `POST /prompt`.
3. ComfyUI legt den Auftrag in die Warteschlange.
4. Der Workflow fragt den Status über `GET /history/{prompt_id}` ab.
5. Das Ergebnis wird über den View-Endpunkt abgerufen und weitergegeben.

<p align="center"><img src="./assets/diagrams/cicd-pipeline.svg" alt="n8n und ComfyUI Ablauf" width="92%"></p>

Die Grafik stellt den Integrationsablauf dar, keine Aussage über einen aktiven Produktivbetrieb.

</details>

<br>

<img src="./assets/profile/h_projects.png" alt="04 Repository Projects" width="100%">

<table>
<tr>
<td width="50%"><a href="./ai-stack/README.md"><img src="./assets/profile/p_stack.png" alt="AI Automation Stack" width="100%"></a></td>
<td width="50%"><a href="./api_server.py"><img src="./assets/profile/p_api.png" alt="Workflow Documentation API" width="100%"></a></td>
</tr>
<tr>
<td width="50%"><a href="./workflows/"><img src="./assets/profile/p_n8n.png" alt="n8n Workflow Collection" width="100%"></a></td>
<td width="50%"><a href="./medcards-ai/README.md"><img src="./assets/profile/p_med.png" alt="MEDCARDS.AI" width="100%"></a></td>
</tr>
</table>

<sub>MEDCARDS.AI ist ein dokumentiertes Projektkonzept, kein Nachweis eines veröffentlichten oder produktiv betriebenen Dienstes. Ursprüngliche Projektdokumentation, Lizenz- und Quellenhinweise der n8n-Sammlung bleiben erhalten: [Projektdokumentation](./README_PROJECT.md).</sub>

<br>

<img src="./assets/profile/h_tech.png" alt="05 Technology Overview" width="100%">
<img src="./assets/profile/tech.png" alt="Technologien: Backend, Data und Search, Automation, AI und Media, Containers, Web, Android, Infrastructure" width="100%">

<sub>Die Übersicht fasst Technologien zusammen, die in Projektdateien und Dokumentationen referenziert werden, nicht ihren produktiven Einsatz in jedem Projekt.</sub>

<br>

<img src="./assets/profile/h_principles.png" alt="06 Engineering Principles" width="100%">
<img src="./assets/profile/principles.png" alt="Clear Boundaries, Explicit Interfaces, Operational Clarity, Data Integrity, Security by Configuration, Evidence-Based Documentation" width="100%">

<br>

<div align="center">

[Repositories](https://github.com/emadhadid?tab=repositories) · [Contribution Activity](https://github.com/emadhadid?tab=overview)

<sub>Projektbezogene Dokumentation, Lizenzen und ursprüngliche Quellenangaben bleiben erhalten.</sub>

</div>
