<div align="center">

<img src="assets/profile/banner.svg" alt="Emad Hadid, Softwarearchitektur, KI-Automatisierung und Backend-Entwicklung" width="100%">

<br>

**Konzeption und technische Umsetzung digitaler Systeme**
mit Schwerpunkt auf Softwarearchitektur, KI-gestützter Automatisierung und Backend-Entwicklung.

<br>

[Projekt-Store](https://emadhadid.github.io/EmadHadid/store/) &nbsp;|&nbsp; [Repositories](https://github.com/emadhadid?tab=repositories) &nbsp;|&nbsp; [Aktivität](https://github.com/emadhadid?tab=overview)

<img src="assets/profile/divider.svg" alt="" width="100%">

</div>

## Projekte

<table>
  <tr>
    <td width="50%"><a href="ai-stack/README.md"><img src="assets/profile/card-ai-stack.svg" alt="AI Automation Stack" width="100%"></a></td>
    <td width="50%"><a href="api_server.py"><img src="assets/profile/card-workflow-api.svg" alt="Workflow Documentation API" width="100%"></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="medcards-ai/README.md"><img src="assets/profile/card-medcards.svg" alt="MEDCARDS.AI" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/emadhadid?tab=repositories"><img src="assets/profile/card-android.svg" alt="Android und Media" width="100%"></a></td>
  </tr>
</table>

<div align="center"><img src="assets/profile/divider.svg" alt="" width="100%"></div>

## Architektur

<details open>
<summary><b>AI Automation Stack</b> &nbsp;(n8n, Agent Zero, ComfyUI, Docker Compose)</summary>
<br>

Der Ordner [`ai-stack/`](ai-stack/README.md) beschreibt eine containerisierte lokale Umgebung mit drei getrennten Diensten. n8n übernimmt Orchestrierung und Trigger, Agent Zero stellt eine eigenständige Agent-Laufzeitumgebung bereit, ComfyUI verarbeitet Bild- und Medien-Workflows. Gemeinsame Volumes ermöglichen den Dateiaustausch.

<img src="assets/diagrams/multi-agent-architecture.svg" alt="AI Automation Stack Architektur" width="100%">

Die Darstellung beschreibt die konfigurierte Dienststruktur in [`docker-compose.yml`](ai-stack/docker-compose.yml). Sie ist kein Nachweis eines dauerhaft betriebenen öffentlichen Systems.

</details>

<details>
<summary><b>Workflow Documentation API</b> &nbsp;(Python, FastAPI, SQLite, FTS5)</summary>
<br>

FastAPI stellt Endpunkte für Dokumentation, Suche und Kennzahlen bereit. Die Workflow-Metadaten liegen in SQLite, die Volltextsuche über Namen, Beschreibungen, Integrationen und Tags übernimmt FTS5. Indizes und Datenbank-Trigger halten Filter und Suchindex synchron.

<img src="assets/diagrams/microservices-architecture.svg" alt="Workflow Documentation API Architektur" width="100%">

Umsetzung in [`api_server.py`](api_server.py) und [`workflow_db.py`](workflow_db.py). Die konkrete Datenbasis hängt von den lokal indexierten Workflow-Dateien ab.

</details>

<details>
<summary><b>Workflow-Ablauf: n8n und ComfyUI</b></summary>
<br>

1. Ein Webhook, Zeitplan oder manueller Start löst den Workflow aus.
2. n8n übergibt den Auftrag an den ComfyUI-Endpunkt `POST /prompt`.
3. ComfyUI legt den Auftrag in die Warteschlange.
4. Der Workflow fragt den Status über `GET /history/{prompt_id}` ab.
5. Das Ergebnis wird über den View-Endpunkt abgerufen und weitergegeben.

<img src="assets/diagrams/cicd-pipeline.svg" alt="n8n und ComfyUI Ablauf" width="100%">

Die Grafik stellt den dokumentierten Integrationsablauf dar, keinen automatisch aktiven Produktivbetrieb.

</details>

<div align="center"><img src="assets/profile/divider.svg" alt="" width="100%"></div>

## Technologien

<img src="assets/profile/stack.svg" alt="Technologieübersicht: Python, FastAPI, SQLite, n8n, Docker, Next.js, Kotlin und weitere" width="100%">

Die Übersicht fasst Technologien zusammen, die in Projektdateien und Dokumentationen referenziert werden. Sie sagt nicht aus, dass jede Technologie in jedem Projekt produktiv eingesetzt wird.

<div align="center"><img src="assets/profile/divider.svg" alt="" width="100%"></div>

## Arbeitsprinzipien

| | |
|---|---|
| **Klare Grenzen** | Oberfläche, Geschäftslogik, Datenhaltung und externe Dienste sind getrennt. |
| **Explizite Schnittstellen** | Ein- und Ausgabeformate von APIs und Workflow-Schritten sind definiert. |
| **Nachvollziehbarer Betrieb** | Konfiguration, Start und Abhängigkeiten sind dokumentiert. |
| **Datenintegrität** | Validierung, Indizierung und konsistente Datenhaltung. |
| **Sicherheit durch Konfiguration** | Zugangsdaten werden nicht versioniert, Dienste nur gezielt freigegeben. |
| **Belegte Dokumentation** | Implementierung, Projektkonzept und Referenzarchitektur werden klar unterschieden. |

<br>

<div align="center">
<sub>Projektbezogene Dokumentation, Lizenzen und ursprüngliche Quellenangaben bleiben erhalten.</sub>
</div>
