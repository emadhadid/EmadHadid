<div align="center">
EMAD HADID

DIGITAL EXCELLENCE · INTELLIGENT DIGITAL SYSTEMS

Digital Systems Architect · AI Engineering · Automation · Software Architecture

Engineering Intelligence. Building the Future.

[WhatsApp · Direktkontakt](https://wa.me/4917656657466) · [GitHub · @emadhadid](https://github.com/emadhadid)
</div>

---

01 · Profil | الملف الشخصي

<font color="#E53935">Ich konzipiere und entwickle digitale Systeme, die Softwareentwicklung, Automatisierung und künstliche Intelligenz miteinander verbinden. Mein Fokus liegt auf durchdachter Systemarchitektur, zuverlässigen Schnittstellen, praktischen Automatisierungsabläufen und intelligenten Anwendungen. Technologie ist für mich das Zusammenspiel klar strukturierter Komponenten, die gemeinsam reale Probleme lösen.</font>

<div dir="rtl" align="right"><font color="#D4A017">أعمل على تصميم وتطوير أنظمة رقمية تجمع بين هندسة البرمجيات والأتمتة والذكاء الاصطناعي. أركز على هندسة الأنظمة، وبناء واجهات برمجية موثوقة، وأتمتة سير العمل، وتطوير تطبيقات ذكية. التكنولوجيا بالنسبة لي منظومة من المكونات المترابطة التي تعمل معاً لحل مشكلات حقيقية.</font></div>

---

02 · Engineering Domains | مجالات العمل الهندسي

<font color="#E53935">AI Engineering: KI-Anwendungen, Agent-Runtimes und Integration intelligenter Dienste.</font>

<div dir="rtl" align="right"><font color="#D4A017">هندسة الذكاء الاصطناعي: تطبيقات الذكاء الاصطناعي وبيئات تشغيل الوكلاء وربط الخدمات الذكية.</font></div>
<font color="#E53935">Multi-Agent Systems: Architekturmodelle, Rollenverteilung, Koordination und Validierung.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأنظمة متعددة الوكلاء: المعمارية وتوزيع الأدوار والتنسيق والتحقق.</font></div>
<font color="#E53935">Automation Engineering: n8n, Workflows, Webhooks und API-Integrationen.</font>

<div dir="rtl" align="right"><font color="#D4A017">هندسة الأتمتة: n8n وسير العمل وWebhooks وتكامل واجهات API.</font></div>
<font color="#E53935">Backend & APIs: Python, FastAPI, REST-Schnittstellen und Datenverarbeitung.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأنظمة الخلفية: Python وFastAPI وواجهات REST ومعالجة البيانات.</font></div>
<font color="#E53935">System Architecture: Container, Datenbanken, Deployment und Systemintegration.</font>

<div dir="rtl" align="right"><font color="#D4A017">هندسة الأنظمة: الحاويات وقواعد البيانات والنشر وتكامل الأنظمة.</font></div>
<font color="#E53935">Application Engineering: dokumentierte Web- und Android-Projekte.</font>

<div dir="rtl" align="right"><font color="#D4A017">تطوير التطبيقات: مشاريع ويب وأندرويد موثقة.</font></div>

---

03 · AI Engineering | هندسة الذكاء الاصطناعي

Multi-Agent Architecture | معمارية الوكلاء المتعددين

<font color="#E53935">Das folgende Schaubild ist ein Architekturmodell. Es behauptet nicht, dass alle dargestellten Agenten bereits als ausführbare Komponenten in diesem Repository implementiert sind.</font>

<div dir="rtl" align="right"><font color="#D4A017">المخطط التالي تصور معماري لنظام متعدد الوكلاء، ولا يعني أن جميع الوكلاء الظاهرين منفذون حالياً كوحدات تشغيل فعلية في هذا المستودع.</font></div>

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

Agent Roles | أدوار الوكلاء

<font color="#E53935">Supervisor Agent: Koordiniert Aufgaben und Teilaufgaben.</font>

<div dir="rtl" align="right"><font color="#D4A017">المشرف: ينسق المهمة ويوزع المهام الفرعية.</font></div>
<font color="#E53935">Research Agent: Sammelt und strukturiert Informationen.</font>

<div dir="rtl" align="right"><font color="#D4A017">وكيل البحث: يجمع المعلومات وينظمها.</font></div>
<font color="#E53935">Planning Agent: Erstellt einen nachvollziehbaren Plan.</font>

<div dir="rtl" align="right"><font color="#D4A017">وكيل التخطيط: يضع خطة تنفيذ واضحة.</font></div>
<font color="#E53935">Execution Agent: Führt freigegebene Schritte und Tool-Aufrufe aus.</font>

<div dir="rtl" align="right"><font color="#D4A017">وكيل التنفيذ: ينفذ الخطوات المعتمدة ويستخدم الأدوات.</font></div>
<font color="#E53935">Validation Agent: Prüft Ergebnisse und fordert bei Bedarf Korrekturen an.</font>

<div dir="rtl" align="right"><font color="#D4A017">وكيل التحقق: يراجع النتائج ويحدد ما يحتاج إلى تصحيح.</font></div>
<font color="#E53935">Memory & Context: Stellt relevanten Kontext kontrolliert bereit.</font>

<div dir="rtl" align="right"><font color="#D4A017">الذاكرة والسياق: يوفر السياق المناسب بصورة منظمة.</font></div>
<font color="#E53935">Tools & APIs: Verbinden Agenten mit externen Diensten.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأدوات وواجهات API: تربط الوكلاء بالخدمات الخارجية.</font></div>

Agent Lifecycle | دورة حياة الوكيل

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

Agent Communication | التواصل بين الوكلاء

<font color="#E53935">Die Kommunikation sollte über klar definierte Aufgaben, strukturierte Ergebnisse, gemeinsame Kontextregeln und nachvollziehbare Übergaben erfolgen.</font>

<div dir="rtl" align="right"><font color="#D4A017">يجب أن يعتمد التواصل بين الوكلاء على مهام محددة، ونتائج منظمة، وقواعد واضحة للسياق، وتسليم يمكن تتبعه ومراجعته.</font></div>

[AI Engineering](./docs/ai-engineering.md) · [Multi-Agent Systems](./docs/multi-agent-systems.md)

---

04 · System Architecture | هندسة الأنظمة

<font color="#E53935">Software Architecture: klare Verantwortlichkeiten und modulare Komponenten.</font>

<div dir="rtl" align="right"><font color="#D4A017">هندسة البرمجيات: مسؤوليات واضحة ومكونات مستقلة.</font></div>
<font color="#E53935">Backend Engineering: serverseitige Logik und Datenverarbeitung.</font>

<div dir="rtl" align="right"><font color="#D4A017">هندسة Backend: منطق الخادم ومعالجة البيانات.</font></div>
<font color="#E53935">API Architecture: definierte Schnittstellen zwischen Anwendungen.</font>

<div dir="rtl" align="right"><font color="#D4A017">هندسة API: واجهات واضحة بين التطبيقات.</font></div>
<font color="#E53935">Database Systems: strukturierte Speicherung und kontrollierter Datenzugriff.</font>

<div dir="rtl" align="right"><font color="#D4A017">أنظمة قواعد البيانات: تخزين منظم ووصول مضبوط إلى البيانات.</font></div>
<font color="#E53935">Containers & Deployment: containerisierte Dienste und reproduzierbare Bereitstellung.</font>

<div dir="rtl" align="right"><font color="#D4A017">الحاويات والنشر: خدمات داخل حاويات ونشر قابل للتكرار.</font></div>
<font color="#E53935">Security: sichere Konfiguration, Geheimnisverwaltung und Eingabevalidierung.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأمان: إعدادات آمنة وإدارة الأسرار والتحقق من المدخلات.</font></div>
<font color="#E53935">Integration: Verbindung interner Komponenten und externer Dienste.</font>

<div dir="rtl" align="right"><font color="#D4A017">التكامل: ربط المكونات الداخلية والخدمات الخارجية.</font></div>

System Flow | تدفق النظام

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

<font color="#E53935">Dies ist ein allgemeines Integrationsmuster. Die konkrete Umsetzung hängt vom jeweiligen Projekt ab.</font>

<div dir="rtl" align="right"><font color="#D4A017">هذا نمط عام لتكامل الأنظمة، ويختلف التنفيذ الفعلي بحسب كل مشروع.</font></div>

[System Architecture · هندسة الأنظمة](./docs/system-architecture.md)

---

05 · Automation Engineering | هندسة الأتمتة

<font color="#E53935">Workflow Automation: visuelle und codegestützte Prozessabläufe.</font>

<div dir="rtl" align="right"><font color="#D4A017">أتمتة سير العمل: أتمتة العمليات بصرياً وبرمجياً.</font></div>
<font color="#E53935">API Integration: Verbindung unterschiedlicher Anwendungen und Dienste.</font>

<div dir="rtl" align="right"><font color="#D4A017">تكامل API: ربط التطبيقات والخدمات المختلفة.</font></div>
<font color="#E53935">Webhooks: ereignisbasierte Kommunikation zwischen Systemen.</font>

<div dir="rtl" align="right"><font color="#D4A017">Webhooks: التواصل بين الأنظمة عبر الأحداث.</font></div>
<font color="#E53935">Event-Driven Systems: Reaktion auf definierte Ereignisse.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأنظمة المعتمدة على الأحداث: الاستجابة للأحداث المحددة.</font></div>
<font color="#E53935">AI-Powered Automation: Einbindung intelligenter Dienste in Abläufe.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأتمتة المدعومة بالذكاء الاصطناعي: دمج الخدمات الذكية ضمن سير العمل.</font></div>
<font color="#E53935">Data Processing: Strukturierung und Weitergabe von Informationen.</font>

<div dir="rtl" align="right"><font color="#D4A017">معالجة البيانات: تنظيم المعلومات وتمريرها بين المكونات.</font></div>

Workflow Model | نموذج سير العمل

```mermaid
flowchart LR
    T[Trigger<br/>حدث البدء] --> I[Input<br/>المدخلات]
    I --> P[Processing<br/>المعالجة]
    P --> A[API / AI Service<br/>خدمة API أو AI]
    A --> C[Validation<br/>التحقق]
    C --> O[Output<br/>النتيجة]
```

<font color="#E53935">Der vorhandene n8n-Projektbereich enthält eine Workflow-Sammlung sowie Such- und API-Komponenten. Die ursprüngliche Projektdokumentation und Attribution bleiben erhalten.</font>

<div dir="rtl" align="right"><font color="#D4A017">يحتوي قسم n8n الحالي على مجموعة تدفقات عمل ومكونات للبحث وواجهات API. وقد تم الحفاظ على توثيق المشروع الأصلي ونسبته إلى مصادره.</font></div>

[Automation Engineering](./docs/automation.md) · [n8n Project Documentation](./README_PROJECT.md)

---

06 · Projects Portfolio | معرض المشاريع

AI Automation Stack · n8n · Agent Zero · ComfyUI · Docker

<font color="#E53935">Eine dokumentierte lokale Automatisierungsumgebung, die Workflow-Automatisierung, eine Agent-Laufzeitumgebung und Bildgenerierungsdienste in einem gemeinsamen Stack zusammenführt. Die Dokumentation enthält Startanleitungen, Dienstübersicht und Beispiel-Workflows.</font>

<div dir="rtl" align="right"><font color="#D4A017">بيئة أتمتة محلية موثقة تجمع بين أتمتة سير العمل وبيئة تشغيل للوكلاء وخدمات توليد الصور ضمن منظومة واحدة. يتضمن التوثيق أدلة التشغيل وشرح الخدمات وأمثلة تدفقات العمل.</font></div>

[Projekt öffnen · فتح المشروع](./ai-stack/README.md)

n8n Workflow Collection · Workflow Automation · Integrations · Search

<font color="#E53935">Eine umfangreiche Sammlung von n8n-Workflows mit Such-, Datenbank- und API-Komponenten. Die ursprünglichen Projektinformationen, Lizenzhinweise und Quellenangaben sind separat bewahrt.</font>

<div dir="rtl" align="right"><font color="#D4A017">مجموعة كبيرة من تدفقات n8n مع مكونات البحث وقاعدة البيانات وواجهات API. تم الحفاظ على معلومات المشروع الأصلية والترخيص والمصادر في ملف توثيق مستقل.</font></div>

[Workflows ansehen · استعراض التدفقات](./workflows/) · [Originaldokumentation · التوثيق الأصلي](./README_PROJECT.md)

MEDCARDS.AI · Next.js · Supabase · Claude AI

<font color="#E53935">Ein dokumentiertes Konzept für eine KI-gestützte Lernplattform zur Vorbereitung auf medizinische Fachprüfungen. Beschrieben werden adaptive klinische Fälle, persönliches Feedback und ein KI-Lernbegleiter.</font>

<div dir="rtl" align="right"><font color="#D4A017">تصور موثق لمنصة تعليمية مدعومة بالذكاء الاصطناعي للتحضير للامتحانات الطبية، يتضمن حالات سريرية تكيفية وتغذية راجعة ومساعداً تعليمياً ذكياً.</font></div>

[Projekt öffnen · فتح المشروع](./medcards-ai/README.md)

Backend & API Engineering · Python · FastAPI · SQLite

<font color="#E53935">Das Repository enthält Backend- und Datenbankkomponenten, darunter einen API-Server und Workflow-Datenbankwerkzeuge. Sie werden als technische Bestandteile des vorhandenen Projekts gezeigt, nicht als separates veröffentlichtes Produkt.</font>

<div dir="rtl" align="right"><font color="#D4A017">يحتوي المستودع على مكونات للخادم وقاعدة البيانات، ومنها خادم API وأدوات لإدارة بيانات تدفقات العمل. نعرضها كأجزاء تقنية من المشروع الحالي، وليس كمنتج مستقل منشور.</font></div>

[API Server](./api_server.py) · [Workflow Database](./workflow_db.py)

---

07 · Technology Stack | التقنيات

<font color="#E53935">Die folgenden Technologien sind in den vorhandenen Projektdateien und Dokumentationen referenziert. Dies ist eine Projektübersicht und keine pauschale Behauptung gleicher Produktionserfahrung in jedem Bereich.</font>

<div dir="rtl" align="right"><font color="#D4A017">التقنيات التالية موثقة ضمن ملفات ومشاريع المستودع. وهي قائمة بالتقنيات المرتبطة بالمشاريع، وليست ادعاءً بمستوى خبرة إنتاجية متساوٍ في كل مجال.</font></div>

Backend · Python · FastAPI · REST APIs

Data · SQLite · PostgreSQL / Supabase

Automation · n8n · Webhooks · Workflow Design

AI Services · Agent Zero · Claude AI · ComfyUI

Containers · Docker · Docker Compose

Web · Next.js · JavaScript · Tailwind CSS

Android · Kotlin · AndroidX Media3

DevOps · GitHub Actions · CI/CD · Kubernetes- und Helm-Konfigurationsbereiche im Repository

---

08 · Architecture & Engineering Practice | الممارسات الهندسية

<font color="#E53935">Modularity: Komponenten mit klaren Aufgaben.</font>

<div dir="rtl" align="right"><font color="#D4A017">الوحدات المستقلة: مكونات ذات مهام واضحة.</font></div>
<font color="#E53935">Integration: definierte Übergänge zwischen Diensten.</font>

<div dir="rtl" align="right"><font color="#D4A017">التكامل: نقاط ربط واضحة بين الخدمات.</font></div>
<font color="#E53935">Validation: Ergebnisse prüfen, bevor sie weitergegeben werden.</font>

<div dir="rtl" align="right"><font color="#D4A017">التحقق: مراجعة النتائج قبل التسليم.</font></div>
<font color="#E53935">Security: sichere Konfiguration und Schutz sensibler Daten.</font>

<div dir="rtl" align="right"><font color="#D4A017">الأمان: إعداد آمن وحماية البيانات الحساسة.</font></div>
<font color="#E53935">Documentation: Implementiertes von geplantem Umfang unterscheiden.</font>

<div dir="rtl" align="right"><font color="#D4A017">التوثيق: التمييز بين المنفذ فعلياً وما يزال ضمن الخطة.</font></div>

---

09 · GitHub & Activity | GitHub والنشاط

<font color="#E53935">Mein GitHub-Profil zeigt die tatsächlich veröffentlichten Repositories, Commit-Aktivität und Projektänderungen. Ich verwende bewusst keine manuell erfundenen Kennzahlen oder nicht verifizierten Aktivitätswerte.</font>

<div dir="rtl" align="right"><font color="#D4A017">يعرض حساب GitHub المستودعات المنشورة فعلياً ونشاط المساهمات والتغييرات البرمجية. أتجنب إضافة أرقام يدوية أو إحصائيات غير متحقق منها.</font></div>

[GitHub Profile](https://github.com/emadhadid) · [Repositories](https://github.com/emadhadid?tab=repositories) · [Contributions](https://github.com/emadhadid?tab=overview)

---

10 · Vision & Philosophy | الرؤية والفلسفة

Technology is not just code. It is intelligent problem solving.

<font color="#E53935">Technologie bedeutet für mich mehr als das Schreiben von Code. Sie bedeutet, Systeme zu entwerfen, Zusammenhänge zu erkennen und Ideen in zuverlässige, verständliche und nützliche Lösungen zu verwandeln.</font>

<div dir="rtl" align="right"><font color="#D4A017">أؤمن بأن التكنولوجيا الحقيقية لا تقتصر على كتابة الأكواد، بل تتمثل في بناء أنظمة ذكية قادرة على حل المشكلات، وربط التقنيات، وتحويل الأفكار إلى حلول عملية موثوقة وذات قيمة حقيقية.</font></div>

---

11 · Contact | التواصل

<div align="center">
EMAD HADID · DIGITALE EXZELLENZ

[WhatsApp · Direktkontakt](https://wa.me/4917656657466) · [GitHub · @emadhadid](https://github.com/emadhadid)
</div>

---

Projektbezogene Dokumentation, Lizenzen und ursprüngliche Quellenangaben bleiben erhalten. · تبقى وثائق المشاريع وتراخيصها ومصادرها الأصلية محفوظة.
