# بوليفارد الموصل — الرفع على Railway
1. ارفع محتويات هذا المجلد إلى مستودع GitHub خاص.
2. في railway.com: New Project ثم Deploy from GitHub repo واختر المستودع.
3. في Variables أضف ADMIN_CODE برمز طويل (12 خانة أو أكثر).
4. أضف Volume للخدمة بمسار /data (بدونه تضيع تعديلاتك مع كل نشر).
5. في Settings ثم Networking اضغط Generate Domain.
6. لوحة التحكم: عنوان موقعك ثم /admin

السماء: من قسم «السماء» في اللوحة اختر سماءً جاهزة أو ارفع HDR / JPG / PNG ثم اضغط «حفظ ونشر».

بدون GitHub: ثبّت Railway CLI ثم من داخل المجلد: railway login ثم railway init ثم railway up
