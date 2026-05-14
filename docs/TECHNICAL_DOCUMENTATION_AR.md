# منصة الدعم الجامعي للطلاب - التوثيق التقني الشامل

## فهرس المحتويات

1. [صفحة الغلاف](#1-صفحة-الغلاف)
2. [مقدمة المشروع](#2-مقدمة-المشروع)
3. [التحليل الكامل للنظام](#3-التحليل-الكامل-للنظام)
4. [المعمارية البرمجية](#4-المعمارية-البرمجية-software-architecture)
5. [شرح التقنيات المستخدمة](#5-شرح-التقنيات-المستخدمة)
6. [شرح هيكل المشروع](#6-شرح-هيكل-المشروع-project-structure)
7. [شرح الواجهات والشاشات بالكامل](#7-شرح-الواجهات-والشاشات-بالكامل)
8. [شرح تجربة المستخدم](#8-شرح-تجربة-المستخدم-ux-flow)
9. [مخططات النظام المطلوبة](#9-مخططات-النظام-المطلوبة)
10. [شرح قاعدة البيانات](#10-شرح-قاعدة-البيانات)
11. [شرح الـ APIs](#11-شرح-الـ-apis)
12. [شرح إدارة الحالة](#12-شرح-إدارة-الحالة-state-management)
13. [الأمان](#13-الأمان-security)
14. [الأداء وتحسين السرعة](#14-الأداء-وتحسين-السرعة)
15. [المشاكل والتحديات](#15-المشاكل-والتحديات)
16. [التحسينات المستقبلية](#16-التحسينات-المستقبلية)
17. [الاختبارات](#17-الاختبارات-testing)
18. [النشر والتشغيل](#18-النشر-والتشغيل-deployment)
19. [الخاتمة](#19-الخاتمة)
20. [الملاحق](#20-الملاحق)

---

## 1. صفحة الغلاف

| البند | القيمة |
|---|---|
| اسم المشروع | منصة الدعم الجامعي للطلاب (University Student Support Platform) |
| نوع المشروع | نظام ويب متكامل Full-Stack (Backend API + Server-Side Rendered Web UI) |
| اسم المطور | فادي (بحسب إعداد بيئة العمل الحالية) |
| التاريخ | 14 مايو 2026 |
| الإصدار | v1.0.0 |
| الجهة الأكاديمية | مشروع أكاديمي قابل للاعتماد كمشروع تخرج |

---

## 2. مقدمة المشروع

### فكرة المشروع

منصة رقمية موحدة لإدارة خدمات الدعم الجامعي، تشمل:
- إدارة حسابات المستخدمين (طالب، موظف، مدير).
- إدارة تذاكر الدعم الفني والأكاديمي والمالي.
- إدارة المواعيد مع موظفي الدعم.
- إدارة الطلبات الإدارية الرسمية.
- نشر الإعلانات الجامعية الموجهة.
- إدارة الأسئلة الشائعة مع روبوت محادثة مبني على قاعدة FAQ.
- مركز إشعارات داخلي يتابع التحديثات التشغيلية.

### المشكلة التي يحلها

تعاني البيئات الجامعية غالبًا من تشتت قنوات الخدمة بين البريد الإلكتروني، الزيارات المكتبية، والنماذج الورقية، مما ينتج عنه:
- تأخر معالجة الطلبات.
- غياب التتبع الزمني للحالات.
- صعوبة في قياس الأداء المؤسسي.
- ضعف تجربة الطالب نتيجة عدم وجود نقطة اتصال موحدة.

النظام يعالج ذلك عبر منصة مركزية تعتمد نمذجة واضحة للعمليات وتدفقات بيانات منظمة وقابلة للقياس.

### أهمية المشروع

- توحيد قنوات التواصل بين الطالب والإدارة.
- تقليل زمن الاستجابة للخدمات.
- تمكين الإدارة من مراقبة مؤشرات الأداء (عدد المستخدمين، حالات التذاكر، الطلبات المعلقة).
- زيادة الشفافية من خلال تاريخ الحالة والإشعارات الفورية.
- تأسيس قاعدة برمجية قابلة للتوسع نحو خدمات جامعية أوسع.

### أهداف المشروع

- بناء واجهة API موثوقة ومؤمنة لإدارة الخدمات الجامعية.
- توفير واجهة ويب عملية للطالب والموظف والإداري.
- فرض صلاحيات دقيقة عبر RBAC.
- ضمان سلامة بيانات الهوية عبر JWT + تشفير كلمات المرور.
- تقديم لوحة متابعة إحصائية للإدارة.

### الفئة المستهدفة

- الطلاب: إنشاء التذاكر، حجز المواعيد، تقديم الطلبات، متابعة الإشعارات.
- موظفو الدعم: معالجة التذاكر، تحديث حالات المواعيد والطلبات.
- الإدارة: الإشراف الكامل، إدارة المستخدمين، الإعلانات، الأسئلة الشائعة، التحليلات.

### سيناريوهات الاستخدام الأساسية

1. طالب يسجل دخولًا ثم ينشئ تذكرة دعم تقني ويتابع ردود الموظفين.
2. طالب يحجز موعدًا مع موظف خدمات طلابية ويتلقى تحديث حالة الموعد.
3. طالب يرفع طلبًا إداريًا (Transcript/Enrollment Letter...) ويتابع قراره.
4. مدير ينشر إعلانًا موجّهًا لفئة محددة وتصل إشعارات تلقائية للمستلمين.
5. طالب يطرح سؤالًا في FAQ ويقوم المدير بنشر الإجابة لاحقًا.
6. مدير يتابع الإحصاءات العامة عبر لوحة القيادة.

---

## 3. التحليل الكامل للنظام

### طريقة العمل التشغيلية

يعتمد النظام على نمط متعدد الطبقات:
- طبقة العرض: قوالب EJS مع Bootstrap.
- طبقة النقل: Express Routes + Controllers.
- طبقة منطق الأعمال: Services.
- طبقة الوصول للبيانات: Repositories عبر TypeORM.
- طبقة البيانات: MySQL.

التدفق القياسي لأي عملية:
1. المستخدم يرسل طلب HTTP.
2. Route يطبق Middleware للتحقق/التفويض.
3. Controller يمرر البيانات إلى Service.
4. Service يطبق قواعد الأعمال.
5. Repository ينفذ استعلامات قاعدة البيانات.
6. النتيجة تُعاد إلى العميل JSON (API) أو Rendered View (Web).

### دورة البيانات

- بيانات الهوية: تُنشأ عند التسجيل/الدخول، ويصدر JWT يحوي (id, role, email).
- بيانات المجال Domain Data:
  - Tickets وResponses.
  - Appointments.
  - Support Requests.
  - Announcements.
  - Notifications.
  - FAQs.
- بيانات الحالة اللحظية:
  - Flash messages عبر cookies مؤقتة.
  - حالة الجلسة المنطقية تعتمد وجود Token.

### البنية العامة

- مسارات API تحت `/api`.
- مسارات الويب تحت `/` (مثل `/dashboard`, `/tickets`, `/faq`...).
- نقطة صحة خدمة `/health` للتحقق السريع من التشغيل.

### تدفق العمليات (مثال معالجة تذكرة)

1. الطالب ينشئ تذكرة.
2. يُحفظ السجل في جدول `tickets` بحالة `OPEN`.
3. الموظف/الإداري يعدل الحالة أو يضيف ردًا.
4. النظام يسجل الرد في `ticket_responses` عند وجود رسالة رد.
5. النظام ينشئ إشعارًا للطالب بأن التذكرة تم تحديثها.

### الترابط بين المكونات

- `AuthService` يرتبط بـ `UserRepository` و`JWT` و`bcrypt`.
- `TicketService` يرتبط بـ `TicketRepository`, `UserRepository`, `NotificationService`.
- `DashboardService` يجمع إحصاءات من أكثر من Repository في استعلام متوازي.
- `WebController` يعمل كمنسق Orchestrator لدمج الخدمات في شاشات موحدة.

---

## 4. المعمارية البرمجية (Software Architecture)

### نوع المعمارية

المشروع يعتمد معمارية Layered MVC موسعة على النحو التالي:
- MVC في مستوى HTTP (Routes + Controllers + Views).
- Service Layer لعزل قواعد العمل.
- Repository Pattern لعزل الوصول للبيانات.

### سبب اختيارها

- فصل واضح للمسؤوليات.
- سهولة اختبار منطق الأعمال بمعزل عن الواجهة.
- تسهيل صيانة المشروع أكاديميًا ومهنيًا.
- قابلية التوسع بإضافة وحدات جديدة دون تأثير واسع.

### المميزات

- Modularization ممتاز لكل مجال وظيفي.
- تقليل التشابك Coupling بين المنطق وقاعدة البيانات.
- قابلية إعادة استخدام الخدمات بين API وWeb routes.
- وضوح تدفق التنفيذ للفرق متعددة الأدوار.

### العيوب

- وجود تكرار نسبي بين WebController وAPI Controllers في بعض العمليات.
- غياب طبقة DTO/Validation متقدمة (الاكتفاء بـ `requireFields`).
- الاعتماد على `synchronize: true` في TypeORM غير ملائم للإنتاج واسع النطاق.

### البدائل المنافسة

| البديل | الفكرة | الميزة | العيب | سبب عدم الاختيار |
|---|---|---|---|---|
| Clean Architecture كامل | فصل صارم للطبقات والـ Use Cases | أعلى قابلية اختبار | زيادة التعقيد والزمن | المشروع يستهدف إنتاجية أكاديمية عملية |
| Hexagonal Architecture | منافذ ومحوّلات Ports/Adapters | مرونة تكامل عالية | جهد تصميم كبير | غير ضروري لحجم النسخة الحالية |
| Monolithic MVC بسيط | دمج المنطق في Controllers | سرعة بدء عالية | صيانة ضعيفة عند التوسع | يتعارض مع أهداف الجودة الهندسية |

### Architecture Diagram (Mermaid)

```mermaid
flowchart LR
    U[User Browser] --> W[Web Routes / EJS]
    U --> A[REST API /api]

    W --> C1[WebController]
    A --> C2[API Controllers]

    C1 --> S[Services Layer]
    C2 --> S

    S --> R[Repositories Layer]
    R --> D[(MySQL Database)]

    S --> N[Notification Service]
    S --> J[JWT Utility]
    S --> B[bcrypt Utility]

    M1[Auth Middleware] --> A
    M2[Role Middleware] --> A
    M3[Web Auth Middleware] --> W
```

---

## 5. شرح التقنيات المستخدمة

### 5.1 Node.js

#### معلومات عامة
Node.js بيئة تشغيل JavaScript/TypeScript على الخادم مبنية على V8.

#### لماذا استُخدمت
- ملاءمة ممتازة للتطبيقات الشبكية I/O-bound.
- تكامل مباشر مع نظام npm.
- مناسبة لبنية REST وخدمات الويب السريعة.

#### التحليل الهندسي

| المحور | التقييم |
|---|---|
| المميزات | سرعة تطوير، مجتمع ضخم، أدوات متنوعة |
| العيوب | نموذج single-thread يحتاج تصميمًا جيدًا للعمليات الثقيلة |
| الأداء | ممتاز لعمليات I/O والطلبات المتزامنة |
| قابلية التوسع | أفقية عالية عبر نسخ متعددة وحاويات |
| الأمان | يعتمد على جودة الحزم وتحديثها |
| سهولة التطوير | مرتفعة، خصوصًا مع TypeScript |

#### البدائل المنافسة
- Java Spring Boot: قوي للمؤسسات لكنه أثقل في منحنى التعلم.
- .NET: أداء ممتاز لكن يتطلب بنية تشغيل مختلفة.
- Go: كفاءة عالية لكن يقلل إنتاجية فرق JS.

#### سبب الاختيار النهائي
توافقه الطبيعي مع Express وTypeScript والهدف الأكاديمي الذي يوازن بين الجودة وسرعة التنفيذ.

### 5.2 TypeScript

#### لماذا استُخدمت
- ضبط الأنواع static typing.
- تقليل أخطاء وقت التشغيل.
- توثيق ضمني للبنى والواجهات.

#### المزايا مقابل البدائل
- مقارنة بـ JavaScript خام: أمان نوعي أعلى.
- مقارنة بـ لغات strongly typed أخرى: إنتاجية أعلى لمنظومة Node.

#### العيوب
- خطوة build إضافية.
- تعقيد بسيط في الإعدادات المتقدمة.

### 5.3 Express.js

#### لماذا استُخدمت
- إطار خفيف ومرن لبناء REST وWeb routing.
- دعم ممتاز للـ Middlewares.

#### البدائل
- NestJS: هيكلية أقوى ولكن بتعقيد أعلى.
- Fastify: أداء أعلى غالبًا، لكن منظومة توثيق الفريق الحالي مبنية على Express.

### 5.4 TypeORM

#### لماذا استُخدمت
- ORM ناضج يدعم TypeScript decorators.
- ربط مباشر بين الكيانات البرمجية والجداول.
- تسريع تطوير CRUD والعلاقات.

#### العيوب
- الأداء في بعض الاستعلامات المعقدة يحتاج QueryBuilder دقيق.
- `synchronize: true` مفيد للتطوير لكنه غير مفضل للإنتاج.

#### البدائل
- Prisma: تجربة مطور ممتازة، لكن المشروع بدأ بنمط TypeORM.
- Sequelize: أقل تكاملًا نوعيًا مع TypeScript مقارنة بإعداد TypeORM الحالي.

### 5.5 MySQL

#### لماذا استُخدمت
- قاعدة علائقية مستقرة وواسعة الانتشار.
- مناسبة لعلاقات النظام (Users-Tickets-Requests-Notifications).

#### البدائل
- PostgreSQL: ميزات متقدمة (JSONB, partial indexes) وقد تكون خيار ترقية مستقبلي.
- MongoDB: غير ملائم لنموذج العلاقات الصارم الحالي.

### 5.6 EJS + express-ejs-layouts + Bootstrap

#### لماذا استُخدمت
- SSR بسيط وفعّال للمشاريع الإدارية.
- زمن بدء أقل مقارنة بأطر SPA معقدة.
- Bootstrap يقلل زمن بناء الواجهات.

#### العيوب
- مرونة تفاعلية أقل من React/Vue في الواجهات الغنية.
- احتمال ازدواجية منطق بسيطة بين الخادم والواجهة.

### 5.7 الأمن المدمج (helmet, cors, express-rate-limit, cookie-parser, jsonwebtoken, bcryptjs)

| التقنية | الدور | سبب الاختيار |
|---|---|---|
| helmet | ترويسات حماية HTTP | حماية افتراضية قوية بتكلفة إعداد منخفضة |
| cors | إدارة سياسات الأصل | دعم التكامل عبر النطاقات عند الحاجة |
| express-rate-limit | تقليل إساءة الاستخدام | خط دفاع أول ضد flooding |
| cookie-parser | قراءة cookie token/flash | تكامل مباشر مع Web auth |
| jsonwebtoken | مصادقة عديمة الحالة | انتشار واسع وسهولة الدمج |
| bcryptjs | تشفير كلمات المرور | خوارزمية مجربة وأمنة نسبيًا |

### 5.8 أدوات التطوير

- `ts-node-dev`: تشغيل تطويري سريع مع reload.
- `typescript`: ترجمة المصدر إلى `dist`.
- `morgan`: تتبع الطلبات أثناء التطوير.

---

## 6. شرح هيكل المشروع (Project Structure)

### الشجرة الهيكلية الاحترافية

```text
collage/
├── package.json
├── tsconfig.json
├── .env.example
├── README.md
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   ├── env.ts
│   │   └── data-source.ts
│   ├── controllers/
│   │   ├── AuthController.ts
│   │   ├── UserController.ts
│   │   ├── TicketController.ts
│   │   ├── FAQController.ts
│   │   ├── AppointmentController.ts
│   │   ├── RequestController.ts
│   │   ├── AnnouncementController.ts
│   │   ├── NotificationController.ts
│   │   ├── ChatbotController.ts
│   │   ├── DashboardController.ts
│   │   └── WebController.ts
│   ├── services/
│   ├── repositories/
│   ├── entities/
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   ├── views/
│   ├── public/
│   └── types/
└── docs/
    └── TECHNICAL_DOCUMENTATION_AR.md
```

### وصف المجلدات والملفات المهمة

| العنصر | الوظيفة | الترابط |
|---|---|---|
| src/server.ts | نقطة الإقلاع وتهيئة DB | يعتمد على src/app.ts وconfig/data-source.ts |
| src/app.ts | إعداد middleware والأمان والمسارات | يربط Web Routes وAPI Routes |
| src/config/env.ts | قراءة متغيرات البيئة والتحقق منها | تستخدمه JWT وDataSource |
| src/config/data-source.ts | إعداد TypeORM وكيانات MySQL | أساس جميع repositories |
| src/routes/* | تعريف endpoints | تستدعي controllers + middlewares |
| src/controllers/* | استقبال HTTP وإرجاع response | تفوض المنطق إلى services |
| src/services/* | قواعد الأعمال الرئيسية | تتعامل مع repositories + utils |
| src/repositories/* | استعلامات وقواعد الوصول للبيانات | تستخدم TypeORM repositories |
| src/entities/* | نمذجة الجداول والعلاقات | تستخدمها DataSource وRepositories |
| src/middlewares/* | المصادقة/التفويض/التحقق/الأخطاء | تسبق تنفيذ handlers |
| src/views/* | قوالب الويب EJS | تُغذى من WebController |
| src/utils/* | أدوات مساعدة (JWT, password, paginate) | تستخدم عبر الخدمات |
| src/utils/seed.ts | بيانات أولية للتجربة | يدعم بيئة التطوير والتقييم |

---

## 7. شرح الواجهات والشاشات بالكامل

> ملاحظة منهجية: الوصف أدناه مبني مباشرة على قوالب EJS والمسارات المقابلة لها.

### 7.1 شاشة تسجيل الدخول Login (`/auth/login`)

- الوظيفة: مصادقة المستخدم وإنشاء جلسة منطقية عبر cookie token.
- العناصر:
  - حقل Email.
  - حقل Password.
  - زر Login.
  - رابط Create new account.
- عند الضغط على Login:
  1. إرسال `POST /auth/login` (Web Route).
  2. WebController يستدعي AuthService.login.
  3. عند النجاح: حفظ cookie باسم `token` + flash success + إعادة توجيه `/dashboard`.
  4. عند الفشل: flash error + إعادة توجيه `/auth/login`.
- API المرتبط منطقيًا: `POST /api/auth/login`.
- معالجة الأخطاء: عرض رسالة flash من cookie `flash_error`.

### 7.2 شاشة التسجيل Register (`/auth/register`)

- العناصر:
  - Full Name, Email, Password.
  - زر Register.
  - رابط Already have an account.
- التنفيذ:
  1. `POST /auth/register`.
  2. إنشاء مستخدم جديد بدور STUDENT.
  3. إنشاء JWT وتخزينه في cookie.
  4. الانتقال إلى لوحة التحكم.
- حالات الخطأ:
  - البريد مستخدم مسبقًا -> رسالة خطأ.

### 7.3 لوحة التحكم Dashboard (`/dashboard`)

#### نسخة الطالب/الموظف
- بطاقات/جداول:
  - ملخص تذاكر.
  - المواعيد النشطة.
  - أحدث الإعلانات.
  - الإشعارات.
- العمليات:
  - تحميل بيانات مجمعة من TicketService, AppointmentService, AnnouncementService, NotificationService.

#### نسخة المدير
- بطاقات إحصائية:
  - Total Users.
  - Pending Requests.
  - Active Appointments.
  - Ticket Status Groups.
- قوائم إحصائية:
  - Tickets by Status.
  - Most Common Ticket Categories.
- API مرتبط: `GET /api/dashboard/stats`.

### 7.4 شاشة التذاكر Tickets (`/tickets`)

- العناصر:
  - جدول تذاكر (ID, Title, Category, Status, Owner).
  - زر Details لكل تذكرة.
  - زر Create Ticket للطالب.
  - نموذج تحديث للموظف/المدير (status + responseMessage + Update).
  - Pagination (Previous/Next).
- التسلسل:
  1. تحميل القائمة حسب الدور (طالب = تذاكره، موظف/مدير = جميع التذاكر).
  2. دعم paging على مستوى الواجهة عبر paginate utility.
  3. تحديث الحالة ينفذ `POST /tickets/:id/update`.
- API ذات الصلة:
  - `POST /api/tickets`
  - `GET /api/tickets/my`
  - `GET /api/tickets`
  - `PATCH /api/tickets/:id`

### 7.5 شاشة إنشاء تذكرة (`/tickets/new`)

- الحقول: Title, Category, Description.
- الزر: Submit Ticket.
- النتيجة: إنشاء تذكرة بحالة OPEN وإعادة توجيه `/tickets`.

### 7.6 شاشة تفاصيل التذكرة (`/tickets/:id`)

- العناصر:
  - معلومات التذكرة.
  - قائمة الردود وتاريخها.
  - نموذج تحديث الحالة (للأدوار غير الطالب).
- حالات خاصة:
  - الطالب ممنوع من رؤية تذكرة لا يملكها (403 forbidden).

### 7.7 شاشة FAQ (`/faq`)

- وظائف عامة:
  - عرض الأسئلة المجابة.
  - بحث نصي + فلترة حسب الفئة.
- للطالب:
  - نموذج "Ask Administration a New Question".
- للمدير:
  - نموذج إضافة FAQ مباشر.
  - قسم Pending Student Questions مع نموذج جواب سريع.
  - إمكانات تحديث/حذف FAQ.
- API ذات الصلة:
  - `GET /api/faq`
  - `GET /api/faq/search`
  - `POST /api/faq/questions`
  - `PATCH /api/faq/:id/answer`
  - `POST /api/faq` (admin)

### 7.8 شاشة المواعيد Appointments (`/appointments`, `/appointments/new`)

- شاشة القائمة:
  - جدول موعد (ID, Date, Student, Staff, Status).
  - نموذج تغيير الحالة للموظف/المدير.
- شاشة الإنشاء:
  - Staff member, DateTime, Reason.
  - زر Submit.
- سلوك بعد الحفظ:
  - إنشاء إشعار للموظف المستهدف.

### 7.9 شاشة الطلبات الإدارية Requests (`/requests`, `/requests/new`)

- شاشة القائمة:
  - جدول الطلبات مع الحالة.
  - نموذج تحديث الحالة للموظف/المدير.
- شاشة الإنشاء:
  - نوع الطلب.
  - الوصف.
  - رابط مرفق اختياري.
- سلوك الحالة:
  - تحديث الطلب يولد إشعارًا للطالب.

### 7.10 شاشة الإعلانات Announcements (`/announcements`, `/announcements/new`)

- شاشة العرض:
  - بطاقات إعلان (Title, Content, Priority, Audience).
- شاشة النشر (مدير فقط):
  - Title, Content, Target Audience, Priority.
- عند النشر:
  - توزيع إشعارات تلقائية حسب الجمهور المستهدف.

### 7.11 شاشة الشاتبوت Chatbot (`/chatbot`)

- العناصر:
  - صندوق حوار.
  - حقل سؤال.
  - زر Send.
- المعالجة:
  - تحليل السؤال إلى كلمات مفتاحية.
  - البحث في FAQ المجابة.
  - إرجاع أول جواب مطابق.
  - fallback: "Please contact support or create a ticket."

### 7.12 شاشة الإشعارات (`/notifications`)

- جدول الرسائل.
- Badge حالة Read/Unread.
- زر Mark as Read للإشعار غير المقروء.
- API مرتبط: `PATCH /api/notifications/:id/read`.

### 7.13 شاشات الإدارة (`/admin/users`, `/admin/management`)

#### إدارة المستخدمين
- جدول المستخدمين.
- تغيير الدور عبر select + Save.
- حذف مستخدم مع confirm.

#### إدارة الوحدات
- عرض تجميعي لأحدث سجلات:
  - Tickets.
  - FAQs.
  - Requests.
  - Announcements.

---

## 8. شرح تجربة المستخدم (UX Flow)

### رحلة المستخدم الكاملة

1. يبدأ المستخدم من صفحة الدخول أو التسجيل.
2. بعد المصادقة ينتقل للوحة التحكم.
3. يتنقل عبر الشريط الجانبي إلى الوحدات:
   - Tickets.
   - FAQ.
   - Appointments.
   - Requests.
   - Announcements.
   - Chatbot.
   - Notifications.
4. كل عملية تحديث حالة تنعكس بإشعار للمستخدم المعني.
5. المدير يمتلك مسارات إدارة إضافية.

### السيناريوهات الأساسية

- سيناريو طالب: تسجيل > إنشاء تذكرة > متابعة حالة > قراءة إشعارات.
- سيناريو موظف: استعراض التذاكر > تحديث حالة/إضافة رد > تحديث الموعد/الطلب.
- سيناريو مدير: متابعة الإحصاءات > إدارة المستخدمين > نشر إعلان > إدارة FAQ.

### User Flow Diagram (Mermaid)

```mermaid
flowchart TD
    A[Login/Register] --> B[Dashboard]
    B --> C[Tickets]
    B --> D[FAQ]
    B --> E[Appointments]
    B --> F[Requests]
    B --> G[Announcements]
    B --> H[Chatbot]
    B --> I[Notifications]

    C --> C1[Create/Update Ticket]
    C1 --> I

    E --> E1[Book/Update Appointment]
    E1 --> I

    F --> F1[Create/Update Request]
    F1 --> I

    G --> G1[Publish Announcement]
    G1 --> I

    B --> J[Admin Users]
    B --> K[Admin Management]
```

---

## 9. مخططات النظام المطلوبة

### 9.1 Flowchart: مخطط تدفق النظام

```mermaid
flowchart LR
    Client -->|HTTP Request| Router
    Router --> Middleware
    Middleware --> Controller
    Controller --> Service
    Service --> Repository
    Repository --> Database
    Database --> Repository
    Repository --> Service
    Service --> Controller
    Controller -->|JSON or HTML| Client
```

### 9.2 Flowchart: مخطط تدفق البيانات

```mermaid
flowchart TD
    U[User Input] --> V[Validation]
    V --> A[Business Rules]
    A --> P[Persistence in MySQL]
    P --> N[Notification Generation]
    N --> O[Output Rendering/API Response]
```

### 9.3 Flowchart: مخطط تدفق المستخدم

```mermaid
flowchart TD
    S[Start] --> L[Authenticate]
    L --> R{Role?}
    R -->|STUDENT| ST[Student Features]
    R -->|STAFF| SF[Staff Features]
    R -->|ADMIN| AD[Admin Features]
    ST --> END[Logout]
    SF --> END
    AD --> END
```

### 9.4 Sequence Diagram: تسجيل الدخول

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web Route
    participant C as WebController
    participant S as AuthService
    participant R as UserRepository
    participant DB as MySQL

    U->>W: POST /auth/login
    W->>C: login(req,res)
    C->>S: login(email,password)
    S->>R: findByEmail(email)
    R->>DB: SELECT user
    DB-->>R: user row
    R-->>S: user
    S-->>C: token + user
    C-->>U: set cookie(token) + redirect /dashboard
```

### 9.5 Sequence Diagram: تحديث تذكرة

```mermaid
sequenceDiagram
    participant Staff as Staff/Admin
    participant API as TicketController
    participant TS as TicketService
    participant TR as TicketRepository
    participant UR as UserRepository
    participant NS as NotificationService

    Staff->>API: PATCH /api/tickets/:id
    API->>TS: updateTicket(ticketId,actor,payload)
    TS->>TR: findById(ticketId)
    TR-->>TS: ticket
    TS->>UR: findById(assignedToId?)
    UR-->>TS: user
    TS->>TR: save(ticket)
    TS->>TR: saveResponse(optional)
    TS->>NS: createNotification(studentId,message)
    TS-->>API: updated ticket
    API-->>Staff: 200 JSON
```

### 9.6 Sequence Diagram: نشر إعلان

```mermaid
sequenceDiagram
    participant A as Admin
    participant C as AnnouncementController
    participant S as AnnouncementService
    participant U as UserRepository
    participant N as NotificationService

    A->>C: POST /api/announcements
    C->>S: createAnnouncement(payload)
    S->>U: findById(createdBy)
    S->>S: save announcement
    S->>U: findAll users
    S->>S: filter recipients by targetAudience
    loop لكل مستلم
      S->>N: createNotification(userId)
    end
    S-->>C: saved announcement
```

### 9.7 State Diagram: حالات التذكرة

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> IN_PROGRESS
    IN_PROGRESS --> RESOLVED
    RESOLVED --> CLOSED
    IN_PROGRESS --> CLOSED
    OPEN --> CLOSED
```

### 9.8 State Diagram: حالات الطلب الإداري

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> APPROVED
    PENDING --> REJECTED
```

### 9.9 State Diagram: حالات الموعد

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> CONFIRMED
    PENDING --> CANCELLED
    CONFIRMED --> CANCELLED
```

### 9.10 ER Diagram

```mermaid
erDiagram
    USERS ||--o{ TICKETS : createdBy
    USERS ||--o{ TICKETS : assignedTo
    USERS ||--o{ TICKET_RESPONSES : author
    TICKETS ||--o{ TICKET_RESPONSES : has

    USERS ||--o{ APPOINTMENTS : student
    USERS ||--o{ APPOINTMENTS : staff

    USERS ||--o{ REQUESTS : submits
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ ANNOUNCEMENTS : creates

    USERS {
      int id PK
      string fullName
      string email UK
      string password
      enum role
      string department
      bool isActive
      datetime createdAt
      datetime updatedAt
    }

    TICKETS {
      int id PK
      string title
      text description
      enum category
      enum status
      int createdBy FK
      int assignedTo FK
      datetime createdAt
      datetime updatedAt
    }

    TICKET_RESPONSES {
      int id PK
      text message
      int ticketId FK
      int authorId FK
      datetime createdAt
    }

    FAQS {
      int id PK
      text question
      text answer
      string category
      bool isAnswered
      string askedByName
      string answeredByName
      datetime answeredAt
      datetime createdAt
      datetime updatedAt
    }

    APPOINTMENTS {
      int id PK
      int studentId FK
      int staffId FK
      datetime appointmentDate
      text reason
      enum status
      datetime createdAt
      datetime updatedAt
    }

    REQUESTS {
      int id PK
      int studentId FK
      enum type
      text description
      string attachment
      enum status
      datetime createdAt
      datetime updatedAt
    }

    ANNOUNCEMENTS {
      int id PK
      string title
      text content
      enum targetAudience
      enum priority
      int createdBy FK
      datetime createdAt
    }

    NOTIFICATIONS {
      int id PK
      int userId FK
      text message
      bool isRead
      datetime createdAt
      datetime updatedAt
    }
```

### 9.11 Component Diagram

```mermaid
flowchart TB
    subgraph Presentation
      WEB[EJS Views]
      API[REST Endpoints]
    end

    subgraph Application
      CTRL[Controllers]
      SRV[Services]
    end

    subgraph Infrastructure
      REPO[Repositories]
      DB[(MySQL)]
      SEC[JWT/Bcrypt/Helmet]
    end

    WEB --> CTRL
    API --> CTRL
    CTRL --> SRV
    SRV --> REPO
    REPO --> DB
    CTRL --> SEC
```

### 9.12 Deployment Diagram

```mermaid
flowchart LR
    Dev[Developer Machine] --> Git[(Source Repository)]
    Git --> Build[CI Build Stage]
    Build --> Server[Node.js Runtime Server]
    Server --> MySQL[(MySQL Database)]
    User[Browser Clients] --> Server
```

---

## 10. شرح قاعدة البيانات

### تصميم قاعدة البيانات

قاعدة البيانات علائقية تعتمد نمذجة واضحة لكل مجال وظيفي:
- هوية وصلاحيات: `users`.
- دعم تذاكر: `tickets`, `ticket_responses`.
- خدمة إدارية: `requests`, `appointments`.
- محتوى معرفي: `faqs`.
- تواصل جماعي: `announcements`, `notifications`.

### العلاقات الأساسية

| العلاقة | النوع | سياسة الحذف |
|---|---|---|
| User -> Tickets (createdBy) | One-to-Many | CASCADE |
| User -> Tickets (assignedTo) | One-to-Many | nullable |
| Ticket -> TicketResponses | One-to-Many | CASCADE |
| User -> TicketResponses | One-to-Many | CASCADE |
| User -> Appointments (student/staff) | One-to-Many | CASCADE |
| User -> Requests | One-to-Many | CASCADE |
| User -> Notifications | One-to-Many | CASCADE |
| User -> Announcements | One-to-Many | SET NULL |

### الجداول والحقول المحورية

| الجدول | حقول حرجة |
|---|---|
| users | email (unique), role (enum), password (hashed) |
| tickets | category/status enums, createdBy, assignedTo |
| ticket_responses | ticketId, authorId, message |
| faqs | isAnswered, answeredAt, category |
| requests | type/status enums, attachment |
| appointments | appointmentDate, status, studentId, staffId |
| announcements | targetAudience, priority |
| notifications | userId, isRead |

### المفاتيح والقيود

- مفاتيح أساسية PK رقمية auto-increment في جميع الجداول.
- مفتاح فريد `users.email`.
- مفاتيح خارجية FK لتثبيت سلامة العلاقات.
- Enums لفرض القيم الدلالية المسموحة للحالات.

### الفهارس المقترحة للتحسين

> المشروع الحالي يعتمد الفهارس الافتراضية الأساسية، ويوصى في الإنتاج بإضافة:

- فهرس على `tickets.status` و`tickets.category` لتحسين الإحصاءات.
- فهرس مركب على `notifications(userId, isRead)`.
- فهرس على `appointments.appointmentDate` لدعم countActive.
- فهرس على `requests.status` لتحسين `countPending`.
- Full-text أو بديل مناسب للبحث في `faqs.question/answer` عند نمو البيانات.

### تحسين الأداء على مستوى البيانات

- استخدام `Promise.all` في خدمات متعددة لتقليل زمن الانتظار التراكمي.
- استخدام `take(20)` في بحث FAQ لتقييد حجم النتائج.
- ترتيب نتائج شائع (`createdAt DESC`, `updatedAt DESC`) لتحسين قابلية العرض.

### الأمان على مستوى قاعدة البيانات

- كلمات المرور مخزنة بعد hashing (bcrypt).
- صلاحيات الوصول للعمليات الحساسة مفروضة على مستوى التطبيق.
- ينصح في الإنتاج:
  - حساب DB بصلاحيات أقل امتيازًا.
  - تدوير كلمة مرور DB دوريًا.
  - تفعيل تشفير النقل TLS بين التطبيق وDB.

### ERD (Mermaid)

> راجع مخطط ER في قسم 9.10 حيث يمثل النموذج العلائقي الكامل.

---

## 11. شرح الـ APIs

### مواصفات عامة موحدة

- Base URL: `/api`
- صيغة الاستجابة الناجحة غالبًا:

```json
{
  "success": true,
  "data": {}
}
```

- صيغة الاستجابة عند الخطأ:

```json
{
  "success": false,
  "message": "Error message"
}
```

### 11.1 المصادقة Auth APIs

| Endpoint | Method | Auth | الوصف |
|---|---|---|---|
| /api/auth/register | POST | لا | تسجيل مستخدم جديد |
| /api/auth/login | POST | لا | تسجيل دخول وإرجاع token |

#### POST /api/auth/register

- Request:

```json
{
  "fullName": "Demo Student",
  "email": "student2@university.edu",
  "password": "Student@123",
  "department": "Computer Science"
}
```

- Response 201:

```json
{
  "success": true,
  "data": {
    "token": "jwt-token",
    "user": {
      "id": 10,
      "fullName": "Demo Student",
      "email": "student2@university.edu",
      "role": "STUDENT"
    }
  }
}
```

- أخطاء محتملة:
  - 409: Email already registered.
  - 400: Missing required fields.

#### POST /api/auth/login

- Request:

```json
{
  "email": "student@university.edu",
  "password": "Student@123"
}
```

- أخطاء:
  - 401: Invalid credentials.

### 11.2 Users APIs

| Endpoint | Method | Auth | الدور المطلوب |
|---|---|---|---|
| /api/users/me | GET | نعم | أي مستخدم |
| /api/users/me | PATCH | نعم | أي مستخدم |
| /api/users | GET | نعم | ADMIN |
| /api/users/:id/role | PATCH | نعم | ADMIN |
| /api/users/:id | DELETE | نعم | ADMIN |

### 11.3 Tickets APIs

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/tickets | POST | نعم | STUDENT |
| /api/tickets/my | GET | نعم | STUDENT |
| /api/tickets | GET | نعم | STAFF/ADMIN |
| /api/tickets/:id | PATCH | نعم | STAFF/ADMIN |

#### PATCH /api/tickets/:id (مثال)

```json
{
  "status": "IN_PROGRESS",
  "assignedToId": 2,
  "responseMessage": "We are investigating the issue"
}
```

- Validation:
  - assignedToId يجب أن يكون لمستخدم غير طالب.
- Side Effects:
  - إنشاء TicketResponse عند توفر responseMessage.
  - إنشاء إشعار للطالب صاحب التذكرة.

### 11.4 FAQ APIs

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/faq | GET | لا | عام |
| /api/faq/search?q=... | GET | لا | عام |
| /api/faq/questions | POST | نعم | STUDENT |
| /api/faq/:id/answer | PATCH | نعم | ADMIN |
| /api/faq | POST | نعم | ADMIN |
| /api/faq/:id | PATCH | نعم | ADMIN |
| /api/faq/:id | DELETE | نعم | ADMIN |

### 11.5 Appointments APIs

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/appointments | POST | نعم | STUDENT |
| /api/appointments/my | GET | نعم | أي مستخدم |
| /api/appointments/:id/status | PATCH | نعم | STAFF/ADMIN |

### 11.6 Requests APIs

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/requests | POST | نعم | STUDENT |
| /api/requests/my | GET | نعم | STUDENT |
| /api/requests | GET | نعم | STAFF/ADMIN |
| /api/requests/:id/status | PATCH | نعم | STAFF/ADMIN |

### 11.7 Announcements APIs

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/announcements | GET | لا | عام |
| /api/announcements | POST | نعم | ADMIN |

### 11.8 Notifications APIs

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/notifications/my | GET | نعم | أي مستخدم |
| /api/notifications/:id/read | PATCH | نعم | مالك الإشعار |

### 11.9 Chatbot API

| Endpoint | Method | Auth | الوصف |
|---|---|---|---|
| /api/chatbot/query | POST | لا | إرجاع إجابة FAQ مطابقة أو fallback |

### 11.10 Dashboard API

| Endpoint | Method | Auth | الدور |
|---|---|---|---|
| /api/dashboard/stats | GET | نعم | ADMIN |

---

## 12. شرح إدارة الحالة (State Management)

### نموذج إدارة الحالة في المشروع

المشروع يعتمد نموذجًا هجينًا مناسبًا لـ SSR:
- الحالة المركزية الدائمة: قاعدة البيانات MySQL (Source of Truth).
- الحالة الأمنية: JWT مخزن في cookie أو يُمرر عبر Authorization Header.
- الحالة الانتقالية UI: Flash Messages (`flash_success`, `flash_error`) عبر cookies.

### دورة البيانات

1. يتم إدخال البيانات من النموذج/الـ API request.
2. middleware يتحقق من شروط الحد الأدنى.
3. service يطبق قواعد المجال ويحدث DB.
4. UI يعاد توليده من DB مباشرة في الطلب التالي.

### تحديث البيانات

- التحديثات الكتابية تتم في Services.
- أي تغيير حالة مهم يُتبَع غالبًا بإنشاء Notification.
- لا يوجد client-side state store معقد (Redux/Vuex...) لأن الواجهة SSR.

### التخزين المؤقت والمزامنة

- لا يوجد Cache Layer مخصص حاليًا.
- الاتساق يعتمد transactional consistency الافتراضي في MySQL/TypeORM لكل عملية حفظ.
- عند التوسع يوصى باستخدام Redis لسيناريوهات القراءة المكثفة والإشعارات.

---

## 13. الأمان (Security)

### المصادقة Authentication

- JWT payload: `id`, `role`, `email`.
- token يُستخرج من:
  - `Authorization: Bearer ...`
  - أو cookie `token`.

### التفويض Authorization

- RBAC عبر Middleware `authorize(...roles)` لمسارات API.
- Web roles عبر `requireWebRoles` مع إعادة توجيه/403.

### حماية البيانات

- كلمات المرور عبر `bcrypt` بملح salt rounds = 10.
- منع الوصول غير المصرح به عبر التحقق من `req.user`.

### تشفير البيانات

- تشفير كلمات المرور hashing.
- ينصح مستقبلًا بإضافة HTTPS إجباري وتشفير at-rest عند مستوى DB/backup.

### الحماية من الهجمات

| التهديد | آلية الدفاع الحالية | الملاحظات |
|---|---|---|
| Header attacks | helmet + CSP | مفعّل في app.ts |
| Request Flooding | express-rate-limit | 500 طلب/15 دقيقة |
| Access without token | authenticate middleware | 401 عند الفشل |
| Privilege escalation | authorize + role checks | 403 عند عدم الصلاحية |

### إدارة الجلسات

- Stateless JWT session.
- Web cookies `httpOnly` و`sameSite=lax` لخفض مخاطر XSS/CSRF نسبيًا.
- ينصح بإضافة `secure=true` في بيئة HTTPS الإنتاجية.

### حماية APIs

- إدخال إلزامي للحقول الحرجة عبر `requireFields`.
- توحيد إدارة الأخطاء عبر `errorHandler`.
- فصل واضح بين المسارات العامة والمسارات المحمية.

---

## 14. الأداء وتحسين السرعة

### ممارسات الأداء الحالية

- تجميع استدعاءات مستقلة عبر `Promise.all` (مثل Dashboard stats).
- تحديد أحجام نتائج البحث (FAQ search take 20).
- ترتيب النتائج في الاستعلامات لتقديم بيانات جاهزة للعرض.
- Pagination على واجهة التذاكر لتخفيف الحمل البصري.

### تقليل استهلاك الموارد

- حد حجم JSON body إلى 1MB.
- استخدام morgan dev أثناء التطوير فقط.
- بنية Service/Repository تقلل الاستعلامات العشوائية غير المنظمة.

### الكاش

- غير مفعل حاليًا.
- مقترح:
  - Redis cache للإعلانات وFAQ الشائعة.
  - Cache invalidation عند الكتابة (publish/update/delete).

### التحميل الكسول

- في سياق SSR، التحميل الكسول للبيانات يتم عبر طلب الصفحة عند الحاجة فقط.
- يمكن تحسين الواجهة بإضافة lazy sections أو pagination إضافي للموديولات الثقيلة.

### تحسين الاستعلامات

- إضافة فهارس عملية كما في قسم قاعدة البيانات.
- مراقبة N+1 مع العلاقات عند نمو الأحجام.
- تحديد الأعمدة المطلوبة بدل جلب كل الحقول في بعض المسارات.

### تحسين الرندرة

- استخدام Layout موحد EJS لتقليل التكرار.
- تقليل الحمولة عبر partials وإعادة الاستخدام.

---

## 15. المشاكل والتحديات

### 15.1 التحدي: الاعتماد على synchronize=true

- السبب: تسريع التطوير الأولي.
- الأثر: مخاطر تعديل schema غير متحكم به في الإنتاج.
- الحل: الانتقال إلى migrations versioned.

### 15.2 التحدي: التحقق Validation محدود

- السبب: الاعتماد على `requireFields` فقط.
- الأثر: احتمال تمرير قيم صحيحة شكليًا لكن غير صالحة منطقيًا.
- الحل: اعتماد `class-validator` وDTOs (المكتبة موجودة بالفعل ضمن dependencies).

### 15.3 التحدي: غياب اختبار آلي متكامل

- السبب: تركيز على البناء الوظيفي الأساسي.
- الأثر: زيادة مخاطر الانحدار Regression مع التوسع.
- الحل: إضافة Jest + Supertest + اختبارات طبقة Services.

### 15.4 التحدي: نمو الاستعلامات مع التوسع

- السبب: توسع العلاقات وإحصاءات dashboard.
- الأثر: ارتفاع زمن الاستجابة المحتمل.
- الحل: فهارس + كاش + مراقبة Query Plans.

### 15.5 التحدي: محدودية الشاتبوت

- السبب: خوارزمية مطابقة كلمات مفتاحية بسيطة.
- الأثر: دقة منخفضة للأسئلة المركبة.
- الحل: تحسين semantic matching أو دمج embedding retrieval.

---

## 16. التحسينات المستقبلية

### ميزات وظيفية

- نظام تتبع SLA للتذاكر والطلبات.
- دعم مرفقات ملفات حقيقية (object storage).
- محرك بحث متقدم في FAQ.
- مركز رسائل داخلي ثنائي الاتجاه بين الطالب والموظف.

### تحسينات الأداء

- Redis caching + invalidation policy.
- batch notifications لتقليل عمليات الكتابة المتكررة.
- read replicas لقاعدة البيانات عند الحمل العالي.

### تحسينات الأمان

- MFA للمستخدمين الإداريين.
- تدوير مفاتيح JWT وفق سياسة دورية.
- تدقيق أمني آلي في CI (SCA + lint security rules).

### التوسع المستقبلي

- تحويل الخدمات إلى microservices تدريجيًا عند الحاجة.
- إضافة تطبيق جوال يستهلك نفس API.
- توفير API versioning (`/api/v1`).

---

## 17. الاختبارات (Testing)

### الوضع الحالي

لا توجد حزمة اختبارات مؤتمتة مفعلة في النسخة الحالية، لكن التصميم الطبقي مناسب جدًا لإضافتها.

### 17.1 Unit Testing (مقترح)

- اختبار `AuthService.login/register`.
- اختبار `TicketService.updateTicket` مع سيناريوهات:
  - تذكرة غير موجودة.
  - assignedTo غير صالح.
  - إضافة response + notification.

#### مثال (تصوري)

```ts
it("should reject invalid credentials", async () => {
  await expect(authService.login("x@x.com", "wrong")).rejects.toThrow("Invalid credentials");
});
```

### 17.2 Integration Testing (مقترح)

- اختبار سلسلة Route -> Controller -> Service -> Repository.
- مثال: `POST /api/tickets` مع token طالب صالح.

### 17.3 End-to-End Testing (مقترح)

- سيناريو مستخدم كامل:
  1. Register/Login.
  2. Create ticket.
  3. Staff updates ticket.
  4. Student reads notification.

### 17.4 اختبارات الأداء (مقترح)

- أدوات: k6 أو Artillery.
- حالات:
  - ضغط على `/api/tickets` و`/api/dashboard/stats`.
  - قياس p95 latency تحت أحمال تدريجية.

### 17.5 اختبارات الأمان (مقترح)

- فحص OWASP ZAP أساسي.
- اختبارات:
  - الوصول دون token.
  - تجاوز الدور.
  - محاولة flood requests.

---

## 18. النشر والتشغيل (Deployment)

### بيئة التشغيل

- Runtime: Node.js LTS.
- Database: MySQL 8+.
- Config: `.env`.

### أوامر التشغيل

```bash
npm install
npm run build
npm run dev
npm run start
npm run seed
```

### Docker (مقترح إنتاجي)

#### Dockerfile مرجعي

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/package*.json ./
RUN npm install --omit=dev
COPY --from=build /app/dist ./dist
COPY --from=build /app/src/views ./src/views
COPY --from=build /app/src/public ./src/public
CMD ["node", "dist/server.js"]
```

### CI/CD (مقترح)

مراحل pipeline:
1. Install dependencies.
2. Lint + Type check.
3. Run tests.
4. Build artifact.
5. Deploy to staging.
6. Smoke tests.
7. Manual approval -> production.

### إعدادات السيرفر

- عكس التوجيه عبر Nginx.
- HTTPS عبر شهادات TLS.
- متغيرات بيئة آمنة عبر secret manager.

### المراقبة

- Logs مركزية (ELK/Cloud logging).
- Metrics:
  - معدل الأخطاء.
  - p95 latency.
  - DB connection usage.
- تنبيهات عند تجاوز عتبات الأداء.

---

## 19. الخاتمة

منصة الدعم الجامعي للطلاب تمثل حلًا هندسيًا متكاملًا يجمع بين إدارة الخدمات، الحوكمة التشغيلية، وتجربة المستخدم العملية ضمن إطار بنيوي واضح قابل للتوسع.

### الإنجازات

- بناء API متعددة الوحدات مع RBAC.
- تصميم واجهة ويب SSR تغطي دورة الخدمة كاملة.
- نمذجة علائقية متماسكة تدعم حالات الاستخدام الفعلية.
- دمج آليات أمان أساسية فعالة (JWT, bcrypt, helmet, rate limiting).

### النتائج

- تقليص التعقيد التشغيلي لقنوات الدعم.
- تحسين التتبع والشفافية عبر حالات واضحة وإشعارات.
- جاهزية جيدة للتطوير الأكاديمي والتوسعة المهنية.

### التقييم النهائي

المشروع يحقق متطلبات منصة جامعية عملية بشكل ناضج للنسخة الأولى، مع أساس تقني سليم يتيح الانتقال المنهجي نحو مستوى إنتاجي أعلى عبر تحسينات الاختبار، الهجرة إلى migrations، وتعزيز الأداء والأمن.

---

## 20. الملاحق

### 20.1 أكواد مهمة

#### Middleware المصادقة (فكرة مختصرة)

```ts
const token = extractFromHeaderOrCookie(req);
const payload = verifyJwt(token);
req.user = payload;
```

#### إنشاء إشعار بعد تحديث التذكرة

```ts
await notificationService.createNotification(
  ticket.createdBy.id,
  `Your ticket #${ticket.id} has been updated to ${updated.status}.`
);
```

### 20.2 أمثلة Requests/Responses إضافية

#### POST /api/requests

```json
{
  "type": "TRANSCRIPT",
  "description": "Need official transcript for scholarship",
  "attachment": "https://example.com/file.pdf"
}
```

#### PATCH /api/requests/12/status

```json
{
  "status": "APPROVED"
}
```

#### POST /api/chatbot/query

```json
{
  "question": "How do I request my transcript?"
}
```

#### Response chatbot

```json
{
  "success": true,
  "data": {
    "matched": true,
    "answer": "Create an administrative request and select TRANSCRIPT type.",
    "question": "How do I request my transcript?"
  }
}
```

### 20.3 إعدادات البيئة

```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=university_support
JWT_SECRET=super_secret_change_me
JWT_EXPIRES_IN=1d
```

### 20.4 أوامر التشغيل السريعة

```bash
npm install
npm run seed
npm run dev
```

### 20.5 بيانات Seed الافتراضية

| البريد | كلمة المرور | الدور |
|---|---|---|
| admin@university.edu | Admin@123 | ADMIN |
| staff@university.edu | Staff@123 | STAFF |
| student@university.edu | Student@123 | STUDENT |

### 20.6 مراجع تقنية

- Node.js Documentation
- Express.js Documentation
- TypeORM Documentation
- MySQL 8 Reference Manual
- OWASP ASVS / OWASP Top 10
- JWT RFC 7519
