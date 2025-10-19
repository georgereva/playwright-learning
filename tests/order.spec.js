const { test, expect } = require('@playwright/test');

// 0. Структура тесту https://playwright.dev/docs/writing-tests

test('Обчислення та класифікація замовлення', async ({ page }) => {
  // 1. Навігація
  // Потрібно перейти на сторінку https://www.saucedemo.com/
  await page.goto('https://www.saucedemo.com/');

  // 2. Змінні та Типи даних
  // Створити змінні з початковими значеннями типів Number, String, Boolean
  let age = 27;
  let name = 'Michael';
  let is_qa = true;
  // Потрібно створити 2 змінні з типом String для логіну та паролю
  let username = 'standard_user';
  let password = 'secret_sauce';
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  // Створити змінну типу String з числовим значенням
  let year = '2025';
  // Створити змінну без значення
  let x;
  // 3. Базові оператори та Перетворення типу
  // Явне перетворення рядка на число (використання унарного +)
  year = Number(year);

  // Обчислення (операції +, -, *, /)
  let a = year + 5;
  let b = year - 5;
  let c = year * 5;
  let d = year / 5;

  // Вивести всі значення у консоль
  console.log(`2025 + 5 = ${a}`);
  console.log(`2025 - 5 = ${b}`);
  console.log(`2025 * 5 = ${c}`);
  console.log(`2025 / 5 = ${d}`);

  // 4. Умовні розгалуження: if/else та Оператори порівняння
  let job = Math.round(Math.random() * 100);
  if (job < 18) {
    console.log(job);
    console.log('You are so young, bro!');
  } else if (job > 18 && job < 60) {
    console.log(job);
    console.log('You got a job, bro!');
  } else if (job > 60) {
    console.log(job);
    console.log('Happy retirement, bro!');
  }
  // Використання тернарного оператора '?'
  job % 2 === 0 ? console.log('Парне число') : console.log('Непарне число');
  // 5. Цикли: while і for

  // Створити приклад використання циклу while
  let n = 1;
  while (n <= 5) {
    console.log(n);
    n++;
  }
  console.log('Порахували до 5, ура!');
  // Створити приклад використання циклу for
  let count = 0;
  for (let i = 1; i < 100; i++) {
    if (i % 2 === 0) count += i;
  }
  console.log(`Сума парних чиceл: ${count}`);

  // 6. Конструкція "switch". Створити приклад використання
  let day = 'Sunday';
  switch (day) {
    case 'Monday':
      console.log('Це лише понеділок, бро!!!');
      break;
    case 'Wednesday':
      console.log('Вже краще - це середа, бро!!!');
      break;
    case 'Sunday':
      console.log('Ураа настала неділя, бро!!!');
      break;
  }

  // 7. Перевірити ціну на сайті для товару Sauce Labs Backpack
  // https://playwright.dev/docs/test-assertions
  await expect(page.locator('[data-test="item-4-title-link"]')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('[data-test="inventory-item-description"]').first()).toContainText(
    '29.99',
  );
});
