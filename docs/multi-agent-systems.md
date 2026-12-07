# Multi-Agent Systems | Multi-Agent-Systeme | الأنظمة متعددة الوكلاء

> **Architecture reference / Architekturmodell / مرجع معماري:** The diagrams describe a general design pattern. They do not claim that every agent shown is implemented as a running component in this repository.

## Deutsch

Ein Multi-Agent-System teilt eine komplexe Aufgabe in klar abgegrenzte Rollen auf. Eine mögliche Architektur umfasst:

- **Supervisor:** Koordiniert Aufgaben und Übergaben.
- **Research:** Sammelt und strukturiert Informationen.
- **Planning:** Erstellt einen Ausführungsplan.
- **Execution:** Führt freigegebene Aktionen und Tool-Aufrufe aus.
- **Validation:** Prüft Ergebnisse und fordert bei Bedarf Korrekturen an.
- **Memory / Context:** Stellt relevanten Kontext kontrolliert bereit.
- **Tools & APIs:** Verbinden das System mit externen Diensten.

### Kommunikationsregeln
1. Jede Teilaufgabe erhält ein klares Ziel.
2. Ergebnisse werden in einem definierten Format übergeben.
3. Kontext wird nur soweit nötig weitergegeben.
4. Kritische Ergebnisse werden validiert.
5. Fehler und Wiederholungen bleiben nachvollziehbar.

## العربية

يقسم النظام متعدد الوكلاء المهمة المعقدة إلى أدوار واضحة. ويمكن أن تتضمن المعمارية:

- **المشرف:** ينسق المهام وعمليات التسليم.
- **البحث:** يجمع المعلومات وينظمها.
- **التخطيط:** يضع خطة التنفيذ.
- **التنفيذ:** ينفذ الإجراءات المعتمدة واستدعاءات الأدوات.
- **التحقق:** يراجع النتائج ويطلب التصحيح عند الحاجة.
- **الذاكرة والسياق:** يوفر السياق المناسب بصورة مضبوطة.
- **الأدوات وواجهات API:** تربط النظام بالخدمات الخارجية.

### قواعد التواصل
1. تحديد هدف واضح لكل مهمة فرعية.
2. تسليم النتائج بتنسيق محدد.
3. تمرير القدر الضروري فقط من السياق.
4. التحقق من النتائج المهمة.
5. جعل الأخطاء وإعادة المحاولة قابلة للتتبع.
