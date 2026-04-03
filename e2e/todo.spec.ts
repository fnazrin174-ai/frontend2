import { test, expect } from '@playwright/test'

const email = `test-${Date.now()}@example.com`
const password = 'password123'

test.describe('Authentication', () => {
  test('unauthenticated visit to / redirects to /login', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL('/login')
  })

  test('sign up with a new email and password', async ({ page }) => {
    await page.goto('/signup')
    await page.fill('input[name="email"]', email)
    await page.fill('input[name="password"]', password)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
  })

  test('log out redirects to /login', async ({ page }) => {
    await page.goto('/signup')
    await page.fill('input[name="email"]', `logout-${Date.now()}@example.com`)
    await page.fill('input[name="password"]', password)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/login')
  })

  test('log in with valid credentials redirects to /', async ({ page }) => {
    // sign up first
    await page.goto('/signup')
    const loginEmail = `login-${Date.now()}@example.com`
    await page.fill('input[name="email"]', loginEmail)
    await page.fill('input[name="password"]', password)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')

    // sign out
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/login')

    // log back in
    await page.fill('input[name="email"]', loginEmail)
    await page.fill('input[name="password"]', password)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
  })

  test('invalid login shows error message', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[name="email"]', 'nobody@example.com')
    await page.fill('input[name="password"]', 'wrongpassword')
    await page.click('button[type="submit"]')
    await expect(page.locator('p.text-red-600')).toBeVisible()
  })
})

test.describe('Todo operations', () => {
  test.beforeEach(async ({ page }) => {
    // sign up and land on the todo page
    await page.goto('/signup')
    await page.fill('input[name="email"]', `todo-${Date.now()}@example.com`)
    await page.fill('input[name="password"]', password)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')
  })

  test('create a new task and verify it appears in the list', async ({ page }) => {
    await page.fill('input[name="title"]', 'Buy groceries')
    await page.click('button[type="submit"]:near(input[name="title"])')
    await expect(page.getByText('Buy groceries')).toBeVisible()
  })

  test('toggle a task as complete shows strikethrough', async ({ page }) => {
    await page.fill('input[name="title"]', 'Finish report')
    await page.click('button[type="submit"]:near(input[name="title"])')
    await expect(page.getByText('Finish report')).toBeVisible()
    await page.locator('li').filter({ hasText: 'Finish report' }).getByRole('checkbox').click()
    const title = page.getByText('Finish report')
    await expect(title).toHaveCSS('text-decoration-line', 'line-through')
  })

  test('delete a task and verify it disappears', async ({ page }) => {
    await page.fill('input[name="title"]', 'Task to delete')
    await page.click('button[type="submit"]:near(input[name="title"])')
    await expect(page.getByText('Task to delete')).toBeVisible()
    await page.locator('li').filter({ hasText: 'Task to delete' }).getByRole('button', { name: /delete/i }).click()
    await expect(page.getByText('Task to delete')).not.toBeVisible()
  })
})
