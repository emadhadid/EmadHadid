## Profile

Konzeption und technische Umsetzung digitaler Systeme mit Schwerpunkt auf Softwarearchitektur, KI-gestützter Automatisierung und Backend-Entwicklung. Der Fokus liegt auf nachvollziehbaren Systemstrukturen, klaren Schnittstellen und der Integration spezialisierter Dienste.

Die Repository-Inhalte umfassen eine lokale KI-Automatisierungsumgebung, eine n8n-Workflow-Sammlung mit Such- und Dokumentationskomponenten sowie dokumentierte Anwendungsarchitekturen.

---

## Technical Focus

| Bereich | Technischer Schwerpunkt |
|---|---|
| **AI Engineering** | Integration von KI-Diensten, Agent-Laufzeitumgebungen und kontrollierter Kontextübergabe |
| **Workflow Automation** | Ereignisgesteuerte Abläufe, Webhooks und Dienstintegration mit n8n |
| **Backend Engineering** | Python, FastAPI, Datenvalidierung und REST-Schnittstellen |
| **Data & Search** | SQLite, relationale Datenmodelle, Indizierung und Volltextsuche mit FTS5 |
| **Container Architecture** | Docker Compose, Service-Netzwerke, persistente Volumes und Health Checks |
| **Application Concepts** | Dokumentierte Web- und Android-Projekte |

---

## AI Automation Stack

**n8n · Agent Zero · ComfyUI · Docker Compose**

Der Ordner `ai-stack/` beschreibt eine containerisierte lokale Umgebung mit drei getrennten Diensten:

- **n8n** übernimmt Workflow-Orchestrierung, Trigger und die Verbindung der Dienste.
- **Agent Zero** stellt eine eigenständige Agent-Laufzeitumgebung bereit.
- **ComfyUI** verarbeitet Workflows zur Bild- und Mediengenerierung.
- **Shared Volumes** ermöglichen den vorgesehenen Austausch gemeinsamer Dateien.

![AI Automation Stack Architecture](./assets/diagrams/multi-agent-architecture.svg)

Die Architektur und Startkonfiguration sind in `ai-stack/docker-compose.yml` dokumentiert. Die Darstellung beschreibt die konfigurierte Dienststruktur; sie ist kein Nachweis eines dauerhaft betriebenen öffentlichen Systems.

[Stack-Dokumentation](./ai-stack/README.md) · [Docker-Compose-Konfiguration](./ai-stack/docker-compose.yml)

---

## Workflow Documentation API

**Python · FastAPI · SQLite · FTS5**

Die Backend-Komponenten bilden einen eigenständigen Dokumentations- und Suchdienst für n8n-Workflows.

- **FastAPI** stellt HTTP-Endpunkte für Dokumentation, Suche und Kennzahlen bereit.
- **WorkflowDatabase** verwaltet Workflow-Metadaten in SQLite.
- **FTS5** ermöglicht die Volltextsuche über Namen, Beschreibungen, Integrationen und Tags.
- **Indizes und Datenbank-Trigger** unterstützen Filterabfragen und die Synchronisierung des Suchindex.
- **Docker Compose** definiert den Dienst sowie optionale Reverse-Proxy-Infrastruktur.

![Workflow Documentation API Architecture](./assets/diagrams/microservices-architecture.svg)

Die Implementierung ist in `api_server.py` und `workflow_db.py` nachvollziehbar. Die konkrete Datenbasis hängt von den lokal indexierten Workflow-Dateien ab.

[API-Implementierung](./api_server.py) · [Datenbankimplementierung](./workflow_db.py) · [Deployment-Konfiguration](./docker-compose.yml)

---

## Workflow Execution: n8n and ComfyUI

Der dokumentierte Integrationsablauf verbindet einen Workflow-Auslöser mit der ComfyUI-API. n8n übernimmt die Prozesssteuerung; ComfyUI stellt die Ausführungs- und Ergebnisendpunkte bereit.

1. Ein Webhook, Zeitplan oder manueller Start löst den Workflow aus.
2. n8n übergibt den Generierungsauftrag an den ComfyUI-Endpunkt `POST /prompt`.
3. ComfyUI legt den Auftrag in die Ausführungswarteschlange.
4. Der Workflow fragt den Status über `GET /history/{prompt_id}` ab.
5. Das Ergebnis wird über den ComfyUI-View-Endpunkt abgerufen und an den vorgesehenen Zielschritt übergeben.

![n8n ComfyUI Workflow](./assets/diagrams/cicd-pipeline.svg)

Die API-Schritte und der typische Ablauf sind in der Dokumentation des AI Automation Stack beschrieben. Die Grafik stellt den Integrationsablauf dar, keine Aussage über einen automatisch aktiven Produktivbetrieb.

[ComfyUI API-Referenz im Projekt](./ai-stack/README.md)

---

## Repository Projects

### n8n Workflow Collection

Sammlung und Dokumentation von n8n-Automatisierungen mit Integrations-, Such- und Datenbankbezug. Die ursprüngliche Projektdokumentation sowie vorhandene Lizenz- und Quellenhinweise bleiben erhalten.

[Workflow-Bereich](./workflows/) · [Ursprüngliche Projektdokumentation](./README_PROJECT.md)

### MEDCARDS.AI

Dokumentiertes Konzept einer KI-gestützten Lernplattform für die Vorbereitung auf medizinische Fachprüfungen. Die Projektunterlagen beschreiben adaptive klinische Fälle, KI-Feedback, Lernfortschritt und eine Supabase-basierte Datenstruktur.

Die Angaben in der Projektdokumentation sind als Projektkonzept und Implementierungsbeschreibung zu verstehen, nicht als Nachweis eines veröffentlichten oder produktiv betriebenen Dienstes.

[Projektübersicht](./medcards-ai/README.md)

### Android and Media Components

Im Repository sind Android-bezogene Technologien und Projektdateien dokumentiert, darunter Kotlin und AndroidX Media3. Der konkrete Funktionsumfang ist anhand der jeweiligen Projektmodule zu beurteilen.

---

## Technology Overview

| Bereich | Technologien im Repository |
|---|---|
| **Backend** | Python, FastAPI, REST |
| **Data & Search** | SQLite, FTS5, PostgreSQL / Supabase |
| **Automation** | n8n, Webhooks, API-Integrationen |
| **AI & Media** | Agent Zero, ComfyUI, Claude AI |
| **Containers** | Docker, Docker Compose |
| **Web** | Next.js, JavaScript, Tailwind CSS |
| **Android** | Kotlin, AndroidX Media3 |
| **Infrastructure** | GitHub Actions sowie vorhandene Kubernetes- und Helm-Konfigurationsbereiche |

Die Übersicht fasst Technologien zusammen, die in Projektdateien und Dokumentationen referenziert werden. Sie stellt keine pauschale Behauptung dar, dass jede Technologie in jedem Projekt produktiv eingesetzt wird.

---

## Engineering Principles

- **Clear Boundaries:** Trennung von Oberfläche, Geschäftslogik, Datenhaltung und externen Diensten.
- **Explicit Interfaces:** Definierte Ein- und Ausgabeformate für APIs und Workflow-Schritte.
- **Operational Clarity:** Konfiguration, Start und Abhängigkeiten nachvollziehbar dokumentieren.
- **Data Integrity:** Validierung, Indizierung und konsistente Datenhaltung berücksichtigen.
- **Security by Configuration:** Zugangsdaten nicht versionieren und Dienste nur gezielt freigeben.
- **Evidence-Based Documentation:** Implementierte Funktionen, Projektkonzepte und Referenzarchitekturen eindeutig unterscheiden.

---

## Repository Activity

Die Repository-Historie dokumentiert Änderungen, Projektstände und technische Weiterentwicklung.

[Repositories](https://github.com/emadhadid?tab=repositories) · [Contribution Activity](https://github.com/emadhadid?tab=overview)

---

<sub>Projektbezogene Dokumentation, Lizenzen und ursprüngliche Quellenangaben bleiben erhalten.</sub>
