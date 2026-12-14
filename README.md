# Zargo — Menu en ligne (site dynamique)

## الملفات
- `index.html` : صفحة المنيو اللي يشوفوها الزبائن
- `admin.html` : لوحة التحكم (تبدّل الأسعار، المنتجات، الأصناف، الصور، الروابط)
- `menu.json` : المعطيات تاع المنيو (تتبدّل أوتوماتيكياً من admin)
- `images/` : اللوغو وصور الأصناف
- `style.css`, `qrcode.js`, `.nojekyll`

## الاستضافة مجاناً على GitHub Pages
1. ادخل لـ github.com وأنشئ حساب (ولا استعمل حسابك).
2. **New repository** → الاسم مثلاً `zargo` → **Public** → Create.
3. **Add file → Upload files** → حط كامل الملفات والمجلد `images` (مباشرة في الجذر، ماشي داخل مجلد آخر) → **Commit changes**.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` و `/ (root)` → **Save**.
5. بعد 1–2 دقيقة يولي الموقع: `https://اسم-المستخدم.github.io/zargo/`

## صنع التوكن (مرة وحدة، غير أنت)
1. GitHub → صورتك فوق → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Repository access: **Only select repositories** → اختار `zargo`.
3. Permissions → **Contents: Read and write** → اختار أطول مدة → Generate → انسخ التوكن.

## إنشاء المستخدم (مرة وحدة، غير أنت)
1. افتح الملف `creer-utilisateur.html` فالبيسي تاعك (ما تطلعوش لـ GitHub).
2. حط owner و repo والتوكن، واختار **كلمة سر** للمستخدم (8 حروف على الأقل).
3. اضغط **Créer l'utilisateur et l'envoyer sur GitHub** (ولا حمّل `config.js` وطلعو بيدك فبلاصة القديم).

## المستخدم
- يفتح `https://اسم-المستخدم.github.io/zargo/admin.html` ويدخّل **كلمة السر برك**.
- يبدّل السوم والمنتجات والأصناف والصور، ويسحب باش يبدّل الترتيب → **Enregistrer** → يبان فالموقع بعد 1–2 دقيقة.
- باش تبدّل كلمة السر ولا كي يفوت وقت التوكن: عاود `creer-utilisateur.html`.
