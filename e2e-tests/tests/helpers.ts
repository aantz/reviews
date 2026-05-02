import { Browser, Page, expect } from "@playwright/test";


export function uniqueId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}
export async function register(page: Page, username: string, password: string) {
  await page.goto("/register");

  await page.locator("#username").fill(username);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Register" }).click();

  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible({ timeout: 15000 });
}

export async function login(page: Page, username: string, password: string) {
  await page.goto("/login");

  await page.locator("#username").fill(username);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible({ timeout: 15000 });
}


export async function logout(page: Page) {
  await page.getByRole("link", { name: "Logout" }).click();
  await expect(page).toHaveURL(/\/login\/?$/, { timeout: 15000 });
}


export async function createTodoList(page: Page, name: string, description: string) {
await page.locator("button:has-text('New todo list')").click();


  await page.locator("#name").fill(name);
  await page.locator("#description").fill(description);


  await page.getByRole("button", { name: /^Create$/ }).click();


  await expect(page.getByRole("heading", { name })).toBeVisible();
}


export async function openTodoListFromLists(page: Page, name: string) {
  const listLink = page.getByRole("link", { name: new RegExp(name) }).first();
  await listLink.click();

  await expect(page.getByText("New task")).toBeVisible({ timeout: 15000 });
}



export async function editTodoListFromSidebar(
  page: Page,
  currentName: string,
  newName: string,
  newDesc: string
) {
  const title = page.getByRole("heading", { name: currentName });
  await expect(title).toBeVisible({ timeout: 15000 });

  const editButton = title.locator("xpath=..").locator("button").first();
  await editButton.click();

  await page.locator("#name").fill(newName);
  await page.locator("#description").fill(newDesc);
  await page.getByRole("button", { name: "Save" }).click();

  await expect(page.getByRole("heading", { name: newName })).toBeVisible({ timeout: 15000 });
}

export async function createTodoItem(page: Page, description: string) {
  await page.getByRole("button", { name: "New task" }).click();
  await page.locator("#description").fill(description);
  await page.getByRole("button", { name: "Create" }).click();
  await expect(page.getByText(description)).toBeVisible();
}

export async function editTodoItem(page: Page, oldDesc: string, newDesc: string) {
  const item = page.locator("li").filter({ hasText: oldDesc }).first();
  await item.locator('button:has(iconify-icon[icon="fluent:edit-20-regular"])').click();
  await page.locator("#description").fill(newDesc);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText(newDesc)).toBeVisible();
}

export async function deleteTodoItem(page: Page, desc: string) {
  const item = page.locator("li").filter({ hasText: desc }).first();
  await item.locator('button:has(iconify-icon[icon="fluent:delete-20-regular"])').click();
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByText(desc)).toHaveCount(0);
}

export async function shareTodoList(page: Page, usernameToShare: string, role: "viewer" | "editor" = "editor") {
  await page.getByRole("button", { name: "Share" }).click();
  const search = page.getByPlaceholder("Type to search for users");
  await search.fill(usernameToShare);
  await search.press("Enter");
  await page.locator("#role").selectOption(role);
  await page.getByRole("button", { name: "share" }).click();
}



export async function deleteFirstTodoList(page: Page) {
  const firstTrashButton = page
    .locator('button:has(iconify-icon[icon="fluent:delete-20-regular"])')
    .first();

  await expect(firstTrashButton).toBeVisible();
  await firstTrashButton.click();

}
export async function updateTodoListNameAndDescription(
  page: Page,
  newName: string,
  newDescription: string
) {
  const nameInput = page.locator("#name");
  const descInput = page.locator("#description");

  await expect(nameInput).toBeVisible({ timeout: 15000 });
  await nameInput.fill(newName);

  await expect(descInput).toBeVisible({ timeout: 15000 });
  await descInput.fill(newDescription);

 
  const saveBtn = page.locator('button:has(iconify-icon[icon="fluent:save-20-regular"])').first();
  await expect(saveBtn).toBeVisible({ timeout: 15000 });
  await saveBtn.click();

  await expect(nameInput).toHaveCount(0, { timeout: 15000 });
}

export async function createTodoItemInFirstList(page: Page, itemDescription: string) {
  const openListBtn = page.locator('iconify-icon[icon="fluent:arrow-enter-20-regular"]').first();
  await expect(openListBtn).toBeVisible({ timeout: 15000 });
  await openListBtn.click();

  const newTask = page.getByText("New task", { exact: true });
  await expect(newTask).toBeVisible({ timeout: 15000 });
  await newTask.click();

  const desc = page.locator("#description");
  await expect(desc).toBeVisible({ timeout: 15000 });
  await desc.fill(itemDescription);

  const createBtn = page.getByRole("button", { name: "Create" });
  await expect(createBtn).toBeVisible({ timeout: 15000 });
  await createBtn.click();


  await expect(page.getByText(itemDescription)).toBeVisible({ timeout: 15000 });
}
export async function shareFirstTodoListWithUser(page: Page, username: string) {
  await page.locator('iconify-icon[icon="fluent:arrow-enter-20-regular"]').first().click();

  await expect(page.getByText("New task")).toBeVisible({ timeout: 15000 });

  await page.locator('iconify-icon[icon="fluent:share-20-regular"]').first().click();


  const usersInput = page.locator("#users");
  await usersInput.click();
  await usersInput.fill(username);
  await usersInput.press("Enter");

await page.locator('button[label="share"]').click();

}
export async function editFirstTodoList(page: Page) {

  const firstTrashButton = page
    .locator('button:has(iconify-icon[icon="fluent:edit-20-regular"])')
    .first();

  await expect(firstTrashButton).toBeVisible();
  await firstTrashButton.click();

}


export async function shareFirstTodoListWithUser2(page: Page, username: string) {

  const shareTopBtn = page.locator('button:has(iconify-icon[icon="fluent:share-20-regular"])').first();
  await expect(shareTopBtn).toBeVisible({ timeout: 15000 });
  await shareTopBtn.click();

}


export async function reloginFresh(
  browser: Browser,
  username: string,
  password: string
): Promise<{ ctx: any; page: Page }> {
  const ctx = await browser.newContext({
    storageState: { cookies: [], origins: [] }, 
  });
  const page = await ctx.newPage();

  await page.goto("/login");
  await page.locator("#username").fill(username);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible({ timeout: 15000 });
  return { ctx, page };
}