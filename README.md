<div align="center">
EMAD HADID

DIGITAL EXCELLENCE · INTELLIGENT DIGITAL SYSTEMS

Digital Systems Architect · AI Engineering · Automation · Software Architecture

Engineering Intelligence. Building the Future.

[WhatsApp · Direktkontakt](https://wa.me/4917656657466) · [GitHub · @emadhadid](https://github.com/emadhadid)

<img alt="Deutsch" src="https://img.shields.io/badge/DEUTSCH-D62828?style=for-the-badge&labelColor=D62828&color=D62828" /> <img alt="العربية" src="https://img.shields.io/badge/العربية-D9A900?style=for-the-badge&labelColor=D9A900&color=D9A900" />
</div>

---

01 · Profil | الملف الشخصي

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Ich konzipiere und entwickle digitale Systeme, die Softwareentwicklung, Automatisierung und künstliche Intelligenz miteinander verbinden. Mein Fokus liegt auf durchdachter Systemarchitektur, zuverlässigen Schnittstellen, praktischen Automatisierungsabläufen und intelligenten Anwendungen. Technologie ist für mich das Zusammenspiel klar strukturierter Komponenten, die gemeinsam reale Probleme lösen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">أعمل على تصميم وتطوير أنظمة رقمية تجمع بين هندسة البرمجيات والأتمتة والذكاء الاصطناعي. أركز على هندسة الأنظمة، وبناء واجهات برمجية موثوقة، وأتمتة سير العمل، وتطوير تطبيقات ذكية. التكنولوجيا بالنسبة لي منظومة من المكونات المترابطة التي تعمل معاً لحل مشكلات حقيقية.</div></font></td></tr></table>

---

02 · Engineering Domains | مجالات العمل الهندسي

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">AI Engineering: KI-Anwendungen, Agent-Runtimes und Integration intelligenter Dienste.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هندسة الذكاء الاصطناعي: تطبيقات الذكاء الاصطناعي وبيئات تشغيل الوكلاء وربط الخدمات الذكية.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Multi-Agent Systems: Architekturmodelle, Rollenverteilung, Koordination und Validierung.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأنظمة متعددة الوكلاء: المعمارية وتوزيع الأدوار والتنسيق والتحقق.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Automation Engineering: n8n, Workflows, Webhooks und API-Integrationen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هندسة الأتمتة: n8n وسير العمل وWebhooks وتكامل واجهات API.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Backend & APIs: Python, FastAPI, REST-Schnittstellen und Datenverarbeitung.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأنظمة الخلفية: Python وFastAPI وواجهات REST ومعالجة البيانات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">System Architecture: Container, Datenbanken, Deployment und Systemintegration.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هندسة الأنظمة: الحاويات وقواعد البيانات والنشر وتكامل الأنظمة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Application Engineering: dokumentierte Web- und Android-Projekte.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">تطوير التطبيقات: مشاريع ويب وأندرويد موثقة.</div></font></td></tr></table>

---

03 · AI Engineering | هندسة الذكاء الاصطناعي

Multi-Agent Architecture | معمارية الوكلاء المتعددين

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Das folgende Schaubild ist ein Architekturmodell. Es behauptet nicht, dass alle dargestellten Agenten bereits als ausführbare Komponenten in diesem Repository implementiert sind.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">المخطط التالي تصور معماري لنظام متعدد الوكلاء، ولا يعني أن جميع الوكلاء الظاهرين منفذون حالياً كوحدات تشغيل فعلية في هذا المستودع.</div></font></td></tr></table>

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

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Supervisor Agent: Koordiniert Aufgaben und Teilaufgaben.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">المشرف: ينسق المهمة ويوزع المهام الفرعية.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Research Agent: Sammelt und strukturiert Informationen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">وكيل البحث: يجمع المعلومات وينظمها.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Planning Agent: Erstellt einen nachvollziehbaren Plan.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">وكيل التخطيط: يضع خطة تنفيذ واضحة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Execution Agent: Führt freigegebene Schritte und Tool-Aufrufe aus.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">وكيل التنفيذ: ينفذ الخطوات المعتمدة ويستخدم الأدوات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Validation Agent: Prüft Ergebnisse und fordert bei Bedarf Korrekturen an.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">وكيل التحقق: يراجع النتائج ويحدد ما يحتاج إلى تصحيح.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Memory & Context: Stellt relevanten Kontext kontrolliert bereit.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الذاكرة والسياق: يوفر السياق المناسب بصورة منظمة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Tools & APIs: Verbinden Agenten mit externen Diensten.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأدوات وواجهات API: تربط الوكلاء بالخدمات الخارجية.</div></font></td></tr></table>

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

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Die Kommunikation sollte über klar definierte Aufgaben, strukturierte Ergebnisse, gemeinsame Kontextregeln und nachvollziehbare Übergaben erfolgen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">يجب أن يعتمد التواصل بين الوكلاء على مهام محددة، ونتائج منظمة، وقواعد واضحة للسياق، وتسليم يمكن تتبعه ومراجعته.</div></font></td></tr></table>

[AI Engineering](./docs/ai-engineering.md) · [Multi-Agent Systems](./docs/multi-agent-systems.md)

---

04 · System Architecture | هندسة الأنظمة

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Software Architecture: klare Verantwortlichkeiten und modulare Komponenten.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هندسة البرمجيات: مسؤوليات واضحة ومكونات مستقلة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Backend Engineering: serverseitige Logik und Datenverarbeitung.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هندسة Backend: منطق الخادم ومعالجة البيانات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">API Architecture: definierte Schnittstellen zwischen Anwendungen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هندسة API: واجهات واضحة بين التطبيقات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Database Systems: strukturierte Speicherung und kontrollierter Datenzugriff.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">أنظمة قواعد البيانات: تخزين منظم ووصول مضبوط إلى البيانات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Containers & Deployment: containerisierte Dienste und reproduzierbare Bereitstellung.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الحاويات والنشر: خدمات داخل حاويات ونشر قابل للتكرار.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Security: sichere Konfiguration, Geheimnisverwaltung und Eingabevalidierung.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأمان: إعدادات آمنة وإدارة الأسرار والتحقق من المدخلات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Integration: Verbindung interner Komponenten und externer Dienste.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">التكامل: ربط المكونات الداخلية والخدمات الخارجية.</div></font></td></tr></table>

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

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Dies ist ein allgemeines Integrationsmuster. Die konkrete Umsetzung hängt vom jeweiligen Projekt ab.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">هذا نمط عام لتكامل الأنظمة، ويختلف التنفيذ الفعلي بحسب كل مشروع.</div></font></td></tr></table>

[System Architecture · هندسة الأنظمة](./docs/system-architecture.md)

---

05 · Automation Engineering | هندسة الأتمتة

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Workflow Automation: visuelle und codegestützte Prozessabläufe.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">أتمتة سير العمل: أتمتة العمليات بصرياً وبرمجياً.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">API Integration: Verbindung unterschiedlicher Anwendungen und Dienste.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">تكامل API: ربط التطبيقات والخدمات المختلفة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Webhooks: ereignisbasierte Kommunikation zwischen Systemen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">Webhooks: التواصل بين الأنظمة عبر الأحداث.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Event-Driven Systems: Reaktion auf definierte Ereignisse.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأنظمة المعتمدة على الأحداث: الاستجابة للأحداث المحددة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">AI-Powered Automation: Einbindung intelligenter Dienste in Abläufe.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأتمتة المدعومة بالذكاء الاصطناعي: دمج الخدمات الذكية ضمن سير العمل.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Data Processing: Strukturierung und Weitergabe von Informationen.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">معالجة البيانات: تنظيم المعلومات وتمريرها بين المكونات.</div></font></td></tr></table>

Workflow Model | نموذج سير العمل

```mermaid
flowchart LR
    T[Trigger<br/>حدث البدء] --> I[Input<br/>المدخلات]
    I --> P[Processing<br/>المعالجة]
    P --> A[API / AI Service<br/>خدمة API أو AI]
    A --> C[Validation<br/>التحقق]
    C --> O[Output<br/>النتيجة]
```

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Der vorhandene n8n-Projektbereich enthält eine Workflow-Sammlung sowie Such- und API-Komponenten. Die ursprüngliche Projektdokumentation und Attribution bleiben erhalten.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">يحتوي قسم n8n الحالي على مجموعة تدفقات عمل ومكونات للبحث وواجهات API. وقد تم الحفاظ على توثيق المشروع الأصلي ونسبته إلى مصادره.</div></font></td></tr></table>

[Automation Engineering](./docs/automation.md) · [n8n Project Documentation](./README_PROJECT.md)

---

06 · Projects Portfolio | معرض المشاريع

AI Automation Stack · n8n · Agent Zero · ComfyUI · Docker

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Eine dokumentierte lokale Automatisierungsumgebung, die Workflow-Automatisierung, eine Agent-Laufzeitumgebung und Bildgenerierungsdienste in einem gemeinsamen Stack zusammenführt. Die Dokumentation enthält Startanleitungen, Dienstübersicht und Beispiel-Workflows.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">بيئة أتمتة محلية موثقة تجمع بين أتمتة سير العمل وبيئة تشغيل للوكلاء وخدمات توليد الصور ضمن منظومة واحدة. يتضمن التوثيق أدلة التشغيل وشرح الخدمات وأمثلة تدفقات العمل.</div></font></td></tr></table>

[Projekt öffnen · فتح المشروع](./ai-stack/README.md)

n8n Workflow Collection · Workflow Automation · Integrations · Search

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Eine umfangreiche Sammlung von n8n-Workflows mit Such-, Datenbank- und API-Komponenten. Die ursprünglichen Projektinformationen, Lizenzhinweise und Quellenangaben sind separat bewahrt.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">مجموعة كبيرة من تدفقات n8n مع مكونات البحث وقاعدة البيانات وواجهات API. تم الحفاظ على معلومات المشروع الأصلية والترخيص والمصادر في ملف توثيق مستقل.</div></font></td></tr></table>

[Workflows ansehen · استعراض التدفقات](./workflows/) · [Originaldokumentation · التوثيق الأصلي](./README_PROJECT.md)

MEDCARDS.AI · Next.js · Supabase · Claude AI

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Ein dokumentiertes Konzept für eine KI-gestützte Lernplattform zur Vorbereitung auf medizinische Fachprüfungen. Beschrieben werden adaptive klinische Fälle, persönliches Feedback und ein KI-Lernbegleiter.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">تصور موثق لمنصة تعليمية مدعومة بالذكاء الاصطناعي للتحضير للامتحانات الطبية، يتضمن حالات سريرية تكيفية وتغذية راجعة ومساعداً تعليمياً ذكياً.</div></font></td></tr></table>

[Projekt öffnen · فتح المشروع](./medcards-ai/README.md)

Backend & API Engineering · Python · FastAPI · SQLite

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Das Repository enthält Backend- und Datenbankkomponenten, darunter einen API-Server und Workflow-Datenbankwerkzeuge. Sie werden als technische Bestandteile des vorhandenen Projekts gezeigt, nicht als separates veröffentlichtes Produkt.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">يحتوي المستودع على مكونات للخادم وقاعدة البيانات، ومنها خادم API وأدوات لإدارة بيانات تدفقات العمل. نعرضها كأجزاء تقنية من المشروع الحالي، وليس كمنتج مستقل منشور.</div></font></td></tr></table>

[API Server](./api_server.py) · [Workflow Database](./workflow_db.py)

---

07 · Technology Stack | التقنيات

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Die folgenden Technologien sind in den vorhandenen Projektdateien und Dokumentationen referenziert. Dies ist eine Projektübersicht und keine pauschale Behauptung gleicher Produktionserfahrung in jedem Bereich.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">التقنيات التالية موثقة ضمن ملفات ومشاريع المستودع. وهي قائمة بالتقنيات المرتبطة بالمشاريع، وليست ادعاءً بمستوى خبرة إنتاجية متساوٍ في كل مجال.</div></font></td></tr></table>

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

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Modularity: Komponenten mit klaren Aufgaben.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الوحدات المستقلة: مكونات ذات مهام واضحة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Integration: definierte Übergänge zwischen Diensten.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">التكامل: نقاط ربط واضحة بين الخدمات.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Validation: Ergebnisse prüfen, bevor sie weitergegeben werden.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">التحقق: مراجعة النتائج قبل التسليم.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Security: sichere Konfiguration und Schutz sensibler Daten.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">الأمان: إعداد آمن وحماية البيانات الحساسة.</div></font></td></tr></table>
<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Documentation: Implementiertes von geplantem Umfang unterscheiden.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">التوثيق: التمييز بين المنفذ فعلياً وما يزال ضمن الخطة.</div></font></td></tr></table>

---

09 · GitHub & Activity | GitHub والنشاط

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Mein GitHub-Profil zeigt die tatsächlich veröffentlichten Repositories, Commit-Aktivität und Projektänderungen. Ich verwende bewusst keine manuell erfundenen Kennzahlen oder nicht verifizierten Aktivitätswerte.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">يعرض حساب GitHub المستودعات المنشورة فعلياً ونشاط المساهمات والتغييرات البرمجية. أتجنب إضافة أرقام يدوية أو إحصائيات غير متحقق منها.</div></font></td></tr></table>

[GitHub Profile](https://github.com/emadhadid) · [Repositories](https://github.com/emadhadid?tab=repositories) · [Contributions](https://github.com/emadhadid?tab=overview)

---

10 · Vision & Philosophy | الرؤية والفلسفة

Technology is not just code. It is intelligent problem solving.

<table><tr><td bgcolor="#C62828"><font color="#FFFFFF">Technologie bedeutet für mich mehr als das Schreiben von Code. Sie bedeutet, Systeme zu entwerfen, Zusammenhänge zu erkennen und Ideen in zuverlässige, verständliche und nützliche Lösungen zu verwandeln.</font></td></tr><tr><td bgcolor="#D9A900"><font color="#FFFFFF"><div dir="rtl" align="right">أؤمن بأن التكنولوجيا الحقيقية لا تقتصر على كتابة الأكواد، بل تتمثل في بناء أنظمة ذكية قادرة على حل المشكلات، وربط التقنيات، وتحويل الأفكار إلى حلول عملية موثوقة وذات قيمة حقيقية.</div></font></td></tr></table>

---

11 · Contact | التواصل

<div align="center">
EMAD HADID · DIGITALE EXZELLENZ

[WhatsApp · Direktkontakt](https://wa.me/4917656657466) · [GitHub · @emadhadid](https://github.com/emadhadid)
</div>

---

Projektbezogene Dokumentation, Lizenzen und ursprüngliche Quellenangaben bleiben erhalten. · تبقى وثائق المشاريع وتراخيصها ومصادرها الأصلية محفوظة.
