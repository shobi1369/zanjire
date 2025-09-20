# راهنمای نصب و راه‌اندازی توابع Appwrite

این راهنما شما را در فرآیند راه‌اندازی و استقرار توابع سمت سرور (Appwrite Functions) برای بازی "زنجیرشکن" یاری می‌کند. انتقال منطق اصلی بازی به سرور، امنیت بازی را به شدت افزایش می‌دهد.

## پیش‌نیازها
- شما باید [Appwrite CLI](https://appwrite.io/docs/command-line) را نصب کرده باشید.
- با دستور `appwrite login` وارد حساب Appwrite خود شوید.
- با دستور `appwrite init project` در ریشه پروژه خود، آن را به پروژه Appwrite متصل کنید.

## مرحله ۱: ایجاد کلید API سمت سرور (Server-Side API Key)
1.  به کنسول Appwrite پروژه خود بروید.
2.  از منوی سمت چپ، به بخش **API Keys** بروید.
3.  یک کلید API جدید بسازید. در بخش **Scopes**، دسترسی‌های زیر را به آن بدهید:
    - `databases.read`
    - `databases.write`
    - `documents.read`
    - `documents.write`
    - `users.read`
4.  کلید ساخته شده (**Secret**) را در جایی امن کپی کنید. در مراحل بعد به آن نیاز خواهیم داشت.

## مرحله ۲: ایجاد و استقرار توابع
برای هر یک از سه تابع زیر، مراحل زیر را تکرار کنید: `evaluate-answer`, `save-game-session`, `start-duel`.

#### ایجاد تابع در Appwrite
1.  با استفاده از Appwrite CLI، دستور زیر را برای ایجاد هر تابع اجرا کنید:
    ```bash
    # برای تابع اول
    appwrite init function --name="evaluate-answer" --id="evaluate-answer" --runtime="node-18.0"

    # برای تابع دوم
    appwrite init function --name="save-game-session" --id="save-game-session" --runtime="node-18.0"

    # برای تابع سوم
    appwrite init function --name="start-duel" --id="start-duel" --runtime="node-18.0"
    ```
2.  پس از اجرای هر دستور، Appwrite یک پوشه جدید به همراه فایل‌های اولیه برای تابع ایجاد می‌کند (مثلاً `evaluate-answer/`).

#### کپی کردن کد و وابستگی‌ها
1.  محتوای فایل `functions_..._main.js` که در پروژه موجود است را در فایل `src/main.js` پوشه تابع مربوطه کپی کنید.
2.  محتوای فایل `functions_..._package.json` را در فایل `package.json` پوشه تابع مربوطه کپی کنید.
3.  فایل‌های `functions_shared_appwrite.js` و `functions_shared_config.js` را در پوشه `src/` هر سه تابع کپی کنید.

#### تنظیم متغیرهای محیطی (Environment Variables)
1.  به کنسول Appwrite -> Functions -> تابع مورد نظر -> تب **Settings** بروید.
2.  در بخش **Environment Variables**، متغیرهای زیر را اضافه کنید:
    - **`APPWRITE_API_KEY`**: کلید API که در مرحله ۱ ساختید.
    - **`GEMINI_API_KEY`**: کلید API شما برای Gemini API. (این متغیر فقط برای تابع `evaluate-answer` لازم است).

#### استقرار تابع
1.  به پوشه تابع در ترمینال بروید (مثلاً `cd evaluate-answer`).
2.  دستور زیر را برای نصب وابستگی‌ها اجرا کنید:
    ```bash
    npm install
    ```
3.  دستور زیر را برای استقرار تابع اجرا کنید:
    ```bash
    appwrite deploy function --functionId="[FUNCTION_ID]"
    ```
    - `[FUNCTION_ID]` را با ID تابع (مثلاً `evaluate-answer`) جایگزین کنید.
4.  پس از استقرار، به تب **Settings** تابع در کنسول Appwrite بروید و در بخش **Execute Access**، دسترسی `any` را اضافه کنید تا کلاینت بتواند تابع را فراخوانی کند.

این مراحل را برای هر سه تابع تکرار کنید. پس از اتمام، اپلیکیشن شما آماده استفاده از معماری امن و جدید خود خواهد بود.
