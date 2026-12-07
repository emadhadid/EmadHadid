<!-- Emad Hadid | Deutsch + العربية -->
<div align="center">

# EMAD HADID

### DIGITAL EXCELLENCE · INTELLIGENT DIGITAL SYSTEMS

**Digital Systems Architect · AI Engineering · Automation · Software Architecture**

*Engineering Intelligence. Building the Future.*

[WhatsApp · Direktkontakt](https://wa.me/4917656657466) · [GitHub · @emadhadid](https://github.com/emadhadid)

<p align="center">
  <img alt="Deutsch" src="https://img.shields.io/badge/DEUTSCH-Red-D62828?style=for-the-badge&labelColor=FFFFFF&color=D62828" />
  <img alt="العربية" src="https://img.shields.io/badge/العربية-Yellow-F2C94C?style=for-the-badge&labelColor=FFFFFF&color=F2C94C" />
</p>

</div>

---

## 01 — Profil | الملف الشخصي

<p><img alt="Deutsch" src="https://img.shields.io/badge/DEUTSCH-D62828?style=flat-square&labelColor=D62828&color=D62828" /></p>

### Deutsch
Ich konzipiere und entwickle digitale Systeme, die Softwareentwicklung, Automatisierung und künstliche Intelligenz miteinander verbinden. Mein Fokus liegt auf durchdachter Systemarchitektur, zuverlässigen Schnittstellen, praktischen Automatisierungsabläufen und intelligenten Anwendungen.

Technologie ist für mich nicht nur eine Sammlung einzelner Werkzeuge, sondern das Zusammenspiel klar strukturierter Komponenten, die gemeinsam reale Probleme lösen.

<p><img alt="العربية" src="https://img.shields.io/badge/العربية-F2C94C?style=flat-square&labelColor=F2C94C&color=F2C94C" /></p>

### العربية
أعمل على تصميم وتطوير أنظمة رقمية تجمع بين هندسة البرمجيات والأتمتة والذكاء الاصطناعي. أركز على هندسة الأنظمة، وبناء واجهات برمجية موثوقة، وأتمتة سير العمل، وتطوير تطبيقات ذكية.

التكنولوجيا بالنسبة لي ليست مجموعة أدوات منفصلة، بل منظومة من المكونات المترابطة التي تعمل معاً لحل مشكلات حقيقية.

---

## 02 — Engineering Domains | مجالات العمل الهندسي

| Bereich · المجال | Schwerpunkt · التركيز |
|---|---|
| **AI Engineering · هندسة الذكاء الاصطناعي** | KI-Anwendungen, Agent-Runtimes und Integration intelligenter Dienste · تطبيقات الذكاء الاصطناعي وربط الخدمات الذكية |
| **Multi-Agent Systems · الأنظمة متعددة الوكلاء** | Architekturmodelle, Rollenverteilung, Koordination und Validierung · المعمارية وتوزيع الأدوار والتنسيق والتحقق |
| **Automation Engineering · هندسة الأتمتة** | n8n, Workflows, Webhooks und API-Integrationen · سير العمل وواجهات الربط والأتمتة |
| **Backend & APIs · الأنظمة الخلفية** | Python, FastAPI, REST-Schnittstellen und Datenverarbeitung · تطوير الخوادم وواجهات REST ومعالجة البيانات |
| **System Architecture · هندسة الأنظمة** | Container, Datenbanken, Deployment und Systemintegration · الحاويات وقواعد البيانات والنشر وتكامل الأنظمة |
| **Application Engineering · تطوير التطبيقات** | Dokumentierte Web- und Android-Projekte · مشاريع الويب وأندرويد الموثقة |

---

## 03 — AI Engineering | هندسة الذكاء الاصطناعي

### Multi-Agent Architecture | معمارية الوكلاء المتعددين

**Deutsch:** Das folgende Schaubild ist ein Architekturmodell. Es behauptet nicht, dass alle dargestellten Agenten bereits als ausführbare Komponenten in diesem Repository implementiert sind.

**العربية:** المخطط التالي تصور معماري لنظام متعدد الوكلاء، ولا يعني أن جميع الوكلاء الظاهرين منفذون حالياً كوحدات تشغيل فعلية في هذا المستودع.

```mermaid
flowchart TD
    U[User Request] --> S[Supervisor Agent]
    S --> R[Research Agent]
    S --> P[Planning Agent]
    P --> E[Execution Agent]
    R --> M[(Shared Memory / Context)]
    P --> M
    E --> V[Validation Agent]
    V -->|Needs revision| P
    V -->|Approved| O[Final Result]
    T[Tools & APIs] <--> E
    T <--> R
```

**Agent-Rollen · أدوار الوكلاء**
- **Supervisor Agent:** Koordiniert Aufgaben und Teilaufgaben. · ينسق المهمة ويوزع المهام الفرعية.
- **Research Agent:** Sammelt und strukturiert Informationen. · يجمع المعلومات وينظمها.
- **Planning Agent:** Erstellt einen nachvollziehbaren Plan. · يضع خطة تنفيذ واضحة.
- **Execution Agent:** Führt freigegebene Schritte und Tool-Aufrufe aus. · ينفذ الخطوات المعتمدة ويستخدم الأدوات.
- **Validation Agent:** Prüft Ergebnisse und fordert bei Bedarf Korrekturen an. · يراجع النتائج ويحدد ما يحتاج إلى تصحيح.
- **Memory & Context:** Stellt relevanten Kontext kontrolliert bereit. · يوفر السياق المناسب بصورة منظمة.
- **Tools & APIs:** Verbinden Agenten mit externen Diensten. · تربط الوكلاء بالخدمات الخارجية.

### Agent Lifecycle | دورة حياة الوكيل

```mermaid
flowchart TD
    A[Aufgabe empfangen<br/>استقبال المهمة] --> B[Anfrage analysieren<br/>تحليل الطلب]
    B --> C[Plan erstellen<br/>وضع الخطة]
    C --> D[Werkzeuge auswählen<br/>اختيار الأدوات]
    D --> E[Ausführung<br/>التنفيذ]
    E --> F[Ergebnis prüfen<br/>التحقق من النتيجة]
    F -->|Korrektur| C
    F -->|Freigabe| G[Ergebnis übergeben<br/>تسليم النتيجة]
```

### Agent Communication | التواصل بين الوكلاء
**Deutsch:** Die Kommunikation sollte über klar definierte Aufgaben, strukturierte Ergebnisse, gemeinsame Kontextregeln und nachvollziehbare Übergaben erfolgen.

**العربية:** يجب أن يعتمد التواصل بين الوكلاء على مهام محددة، ونتائج منظمة، وقواعد واضحة للسياق، وتسليم يمكن تتبعه ومراجعته.

Vertiefung · للمزيد: [AI Engineering](./docs/ai-engineering.md) · [Multi-Agent Systems](./docs/multi-agent-systems.md)

---

## 04 — System Architecture | هندسة الأنظمة

### Architekturprinzipien | المبادئ المعمارية
- **Software Architecture:** Klare Verantwortlichkeiten und modulare Komponenten. · مسؤوليات واضحة ومكونات مستقلة.
- **Backend Engineering:** Serverseitige Logik und Datenverarbeitung. · منطق الخادم ومعالجة البيانات.
- **API Architecture:** Definierte Schnittstellen zwischen Anwendungen. · واجهات واضحة بين التطبيقات.
- **Database Systems:** Strukturierte Speicherung und kontrollierter Datenzugriff. · تخزين منظم ووصول مضبوط إلى البيانات.
- **Containers & Deployment:** Containerisierte Dienste und reproduzierbare Bereitstellung. · خدمات داخل حاويات ونشر قابل للتكرار.
- **Security:** Sichere Konfiguration, Geheimnisverwaltung und Eingabevalidierung. · إعدادات آمنة وإدارة الأسرار والتحقق من المدخلات.
- **Integration:** Verbindung interner Komponenten und externer Dienste. · ربط المكونات الداخلية والخدمات الخارجية.

### System Flow | تدفق النظام
```mermaid
flowchart LR
    U[Benutzer / المستخدم] --> UI[Web- oder App-Oberfläche]
    UI --> API[Backend / API]
    API --> DB[(Datenbank)]
    API --> S[Interne Dienste]
    S --> X[Externe APIs]
    X --> S
    S --> API
    API --> UI
```

**Deutsch:** Allgemeines Integrationsmuster; die konkrete Umsetzung hängt vom jeweiligen Projekt ab.

**العربية:** هذا نمط عام لتكامل الأنظمة، ويختلف التنفيذ الفعلي بحسب كل مشروع.

[System Architecture · هندسة الأنظمة](./docs/system-architecture.md)

---

## 05 — Automation Engineering | هندسة الأتمتة

- **Workflow Automation:** Visuelle und codegestützte Prozessabläufe. · أتمتة العمليات بصرياً وبرمجياً.
- **API Integration:** Verbindung unterschiedlicher Anwendungen und Dienste. · ربط التطبيقات والخدمات المختلفة.
- **Webhooks:** Ereignisbasierte Kommunikation zwischen Systemen. · التواصل بين الأنظمة عبر الأحداث.
- **Event-Driven Systems:** Reaktion auf definierte Ereignisse. · الاستجابة للأحداث المحددة.
- **AI-Powered Automation:** Einbindung intelligenter Dienste in Abläufe. · دمج الخدمات الذكية ضمن سير العمل.
- **Data Processing:** Strukturierung und Weitergabe von Informationen. · تنظيم البيانات وتمريرها بين المكونات.

### Workflow Model | نموذج سير العمل
```mermaid
flowchart LR
    T[Trigger<br/>حدث البدء] --> I[Input<br/>المدخلات]
    I --> P[Processing<br/>المعالجة]
    P --> A[API / AI Service<br/>خدمة API أو AI]
    A --> C[Validation<br/>التحقق]
    C --> O[Output<br/>النتيجة]
```

**Deutsch:** Der vorhandene n8n-Projektbereich enthält eine Workflow-Sammlung sowie Such- und API-Komponenten. Die ursprüngliche Projektdokumentation und Attribution bleiben erhalten.

**العربية:** يحتوي قسم n8n الحالي على مجموعة تدفقات عمل ومكونات للبحث وواجهات API. وقد تم الحفاظ على توثيق المشروع الأصلي ونسبته إلى مصادره.

[Automation Engineering](./docs/automation.md) · [n8n Project Documentation](./README_PROJECT.md)

---

## 06 — Projects Portfolio | معرض المشاريع

### AI Automation Stack
**n8n · Agent Zero · ComfyUI · Docker**

**Deutsch:** Eine dokumentierte lokale Automatisierungsumgebung, die Workflow-Automatisierung, eine Agent-Laufzeitumgebung und Bildgenerierungsdienste in einem gemeinsamen Stack zusammenführt. Die Dokumentation enthält Startanleitungen, Dienstübersicht und Beispiel-Workflows.

**العربية:** بيئة أتمتة محلية موثقة تجمع بين أتمتة سير العمل وبيئة تشغيل للوكلاء وخدمات توليد الصور ضمن منظومة واحدة. يتضمن التوثيق أدلة التشغيل وشرح الخدمات وأمثلة تدفقات العمل.

[Projekt öffnen · فتح المشروع](./ai-stack/README.md)

### n8n Workflow Collection
**Workflow Automation · Integrations · Search**

**Deutsch:** Eine umfangreiche Sammlung von n8n-Workflows mit Such-, Datenbank- und API-Komponenten. Die ursprünglichen Projektinformationen, Lizenzhinweise und Quellenangaben sind separat bewahrt.

**العربية:** مجموعة كبيرة من تدفقات n8n مع مكونات البحث وقاعدة البيانات وواجهات API. تم الحفاظ على معلومات المشروع الأصلية والترخيص والمصادر في ملف توثيق مستقل.

[Workflows ansehen · استعراض التدفقات](./workflows/) · [Originaldokumentation · التوثيق الأصلي](./README_PROJECT.md)

### MEDCARDS.AI
**Next.js · Supabase · Claude AI**

**Deutsch:** Ein dokumentiertes Konzept für eine KI-gestützte Lernplattform zur Vorbereitung auf medizinische Fachprüfungen. Beschrieben werden adaptive klinische Fälle, persönliches Feedback und ein KI-Lernbegleiter.

**العربية:** تصور موثق لمنصة تعليمية مدعومة بالذكاء الاصطناعي للتحضير للامتحانات الطبية، يتضمن حالات سريرية تكيفية وتغذية راجعة ومساعداً تعليمياً ذكياً.

[Projekt öffnen · فتح المشروع](./medcards-ai/README.md)

### Backend & API Engineering
**Python · FastAPI · SQLite**

**Deutsch:** Das Repository enthält Backend- und Datenbankkomponenten, darunter einen API-Server und Workflow-Datenbankwerkzeuge. Sie werden als technische Bestandteile des vorhandenen Projekts gezeigt, nicht als separates veröffentlichtes Produkt.

**العربية:** يحتوي المستودع على مكونات للخادم وقاعدة البيانات، ومنها خادم API وأدوات لإدارة بيانات تدفقات العمل. نعرضها كأجزاء تقنية من المشروع الحالي، وليس كمنتج مستقل منشور.

[API Server](./api_server.py) · [Workflow Database](./workflow_db.py)

---

## 07 — Technology Stack | التقنيات

Die folgenden Technologien sind in den vorhandenen Projektdateien und Dokumentationen referenziert. Dies ist eine Projektübersicht und keine pauschale Behauptung gleicher Produktionserfahrung in jedem Bereich.

التقنيات التالية موثقة ضمن ملفات ومشاريع المستودع. وهي قائمة بالتقنيات المرتبطة بالمشاريع، وليست ادعاءً بمستوى خبرة إنتاجية متساوٍ في كل مجال.

| Bereich · المجال | Technologien · التقنيات |
|---|---|
| **Backend** | Python · FastAPI · REST APIs |
| **Data** | SQLite · PostgreSQL / Supabase |
| **Automation** | n8n · Webhooks · Workflow Design |
| **AI Services** | Agent Zero · Claude AI · ComfyUI |
| **Containers** | Docker · Docker Compose |
| **Web** | Next.js · JavaScript · Tailwind CSS |
| **Android** | Kotlin · AndroidX Media3 |
| **DevOps** | GitHub Actions · CI/CD · Kubernetes- und Helm-Konfigurationsbereiche im Repository |

---

## 08 — Architecture & Engineering Practice | الممارسات الهندسية

- **Modularität · الوحدات المستقلة:** Komponenten mit klaren Aufgaben. · مكونات ذات مهام واضحة.
- **Integration · التكامل:** Definierte Übergänge zwischen Diensten. · نقاط ربط واضحة بين الخدمات.
- **Validation · التحقق:** Ergebnisse prüfen, bevor sie weitergegeben werden. · مراجعة النتائج قبل التسليم.
- **Security · الأمان:** Sichere Konfiguration und Schutz sensibler Daten. · إعداد آمن وحماية البيانات الحساسة.
- **Documentation · التوثيق:** Implementiertes von geplantem Umfang unterscheiden. · التمييز بين المنفذ فعلياً وما يزال ضمن الخطة.

---

## 09 — GitHub & Activity | GitHub والنشاط

**Deutsch:** Mein GitHub-Profil zeigt die tatsächlich veröffentlichten Repositories, Commit-Aktivität und Projektänderungen. Ich verwende bewusst keine manuell erfundenen Kennzahlen oder nicht verifizierten Aktivitätswerte.

**العربية:** يعرض حساب GitHub المستودعات المنشورة فعلياً ونشاط المساهمات والتغييرات البرمجية. أتجنب إضافة أرقام يدوية أو إحصائيات غير متحقق منها.

[GitHub Profile](https://github.com/emadhadid) · [Repositories](https://github.com/emadhadid?tab=repositories) · [Contributions](https://github.com/emadhadid?tab=overview)

---

## 10 — Vision & Philosophy | الرؤية والفلسفة

### Technology is not just code. It is intelligent problem solving.

**Deutsch:** Technologie bedeutet für mich mehr als das Schreiben von Code. Sie bedeutet, Systeme zu entwerfen, Zusammenhänge zu erkennen und Ideen in zuverlässige, verständliche und nützliche Lösungen zu verwandeln.

**العربية:** أؤمن بأن التكنولوجيا الحقيقية لا تقتصر على كتابة الأكواد، بل تتمثل في بناء أنظمة ذكية قادرة على حل المشكلات، وربط التقنيات، وتحويل الأفكار إلى حلول عملية موثوقة وذات قيمة حقيقية.

---

## 11 — Contact | التواصل

<div align="center">

**EMAD HADID · DIGITALE EXZELLENZ**

[WhatsApp · Direktkontakt](https://wa.me/4917656657466)  
[GitHub · @emadhadid](https://github.com/emadhadid)

</div>

---

<sub>Projektbezogene Dokumentation, Lizenzen und ursprüngliche Quellenangaben bleiben erhalten. · تبقى وثائق المشاريع وتراخيصها ومصادرها الأصلية محفوظة.</sub>
