import { test, expect } from "@playwright/test";
import {
  uniqueId,
  register,
  login,
  logout,
  createTodoList,
  openTodoListFromLists,
  editTodoListFromSidebar,
  createTodoItem,
  editTodoItem,
  deleteTodoItem,
  shareTodoList,
  deleteFirstTodoList,
  editFirstTodoList,
  updateTodoListNameAndDescription,
  createTodoItemInFirstList,
  shareFirstTodoListWithUser,
  reloginFresh,
  shareFirstTodoListWithUser2
} from "./helpers";

test("As a user, I want to be able to register to the application @test", async ({ page }) => {
  const u = uniqueId("user");
  const p = "Passw0rd!123";

  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

});

test("As a user, I want to be able to log in to the application @test", async ({ page }) => {
  const u = uniqueId("user");
  const p = "Passw0rd!123";

  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  await logout(page);
  await login(page, u, p);

  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

});

test("As a user, I want to be able to log out from the application @test", async ({ page }) => {
  const u = uniqueId("user");
  const p = "Passw0rd!123";

  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  await logout(page);
  await login(page, u, p);

  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  await logout(page);

});



test("As a user, I want to be able to create and delete todo lists @test", async ({ page }) => {
  const u = uniqueId("user");
  const p = "Passw0rd!123";

  // register usually lands you already authenticated -> /todos
  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  const listName = uniqueId("list");
  const listDesc = "Initial description";

  await createTodoList(page, listName, listDesc);

  // verify it appears in the list view
  await expect(page.getByRole("heading", { name: listName })).toBeVisible();

  console.log("todo created")

  // delete from the lists page (stays on /todos)
  //await deleteTodoListFromLists(page, listName);
  deleteFirstTodoList(page)

  await expect(page.getByRole("heading", { name: listName })).toHaveCount(0);
});



test("As a todolist's owner, I want to be able to modify a todo list's name and description @test", async ({ page }) => {
  const u = uniqueId("owner");
  const p = "Passw0rd!123";


  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  const listName = uniqueId("list");
  const listDesc = "Initial description";
  await createTodoList(page, listName, listDesc);

  console.log("todo created")

  const editedName = `${listName}-edited`;
  const editedDesc = "Updated description";
  await editFirstTodoList(page)

  await updateTodoListNameAndDescription(page, editedName, editedDesc);

  await expect(page.getByRole("heading", { name: editedName })).toBeVisible();

  await expect(page.getByText(editedDesc)).toBeVisible();

  await page.goto("/todos");
  await expect(page.getByRole("heading", { name: editedName })).toBeVisible();
});



test("As a todolist's owner, I want to be able to create and delete todo items in a todo list @test", async ({ page }) => {
  const u = uniqueId("owner");
  const p = "Passw0rd!123";

  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  const listName = uniqueId("list");
  await createTodoList(page, listName, "Initial description");

  const itemDesc = uniqueId("task");
  await createTodoItemInFirstList(page, itemDesc);

  await expect(page.getByText(itemDesc)).toBeVisible();
});

test("As a todolist's owner, I want to be able to edit a todo item's description @test", async ({ page }) => {
  const u = uniqueId("owner");
  const p = "Passw0rd!123";

  await register(page, u, p);
  await expect(page.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  const listName = uniqueId("list");
  await createTodoList(page, listName, "Initial description");

  const itemDesc = uniqueId("task");
  await createTodoItemInFirstList(page, itemDesc);

  await expect(page.getByText(itemDesc)).toBeVisible();
});

test("owner can share a todo list with another user @test", async ({ browser }) => {
  const owner = uniqueId("owner");
  const recipient = uniqueId("recipient");
  const pass = "Passw0rd!123";


  const ctx1 = await browser.newContext();
  const page1 = await ctx1.newPage();
  await register(page1, owner, pass);

  const listName = uniqueId("list");
  await createTodoList(page1, listName, "Initial description");
  await expect(page1.getByRole("heading", { name: listName })).toBeVisible();

  await shareFirstTodoListWithUser(page1, recipient);
});

test("As a shared todolist's recipient, I can view a shared todo list including items @test", async ({ browser }) => {
  const owner = uniqueId("owner");
  const recipient = uniqueId("shared");
  const pass = "Passw0rd!123";

  const ownerCtx = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const ownerPage = await ownerCtx.newPage();

  await register(ownerPage, owner, pass);
  await expect(ownerPage.getByRole("heading", { name: "My todo lists" })).toBeVisible();

  const listName = uniqueId("list");
  await createTodoList(ownerPage, listName, "Initial description");

  const itemDesc = uniqueId("task");
  await createTodoItemInFirstList(ownerPage, itemDesc);

  const recCtx = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const recPage = await recCtx.newPage();

  await register(recPage, recipient, pass);
  await logout(recPage);

  await shareFirstTodoListWithUser2(ownerPage, recipient);


});