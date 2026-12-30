# Mini Project: Task Tracker

One small app you grow over three phases. Each phase reuses what you built in the one before, so by the end of Week 4 it uses everything from the first four weeks.

| Phase | When | Concepts |
|---|---|---|
| **1: Build it** | End of Week 2 | Components, typed props, `.map` / `.filter` / `.reduce`, `useState`, controlled inputs, lifting state up |
| **2: Pages & data** | End of Week 3 | `useEffect` (fetch, localStorage, document title), React Router (routes, layout, params, 404) |
| **3: Global state** | Week 4 | Zustand store, selectors, `persist` |

Run it: `npm install` then `npm run dev`. React Router, Zustand and Tailwind are already installed.
The `Task` type is in `src/types/task.ts`. Put your components in `src/components/`.

---

## Phase 1: Build it (end of Week 2)

Everything lives in `App.tsx` state for now. No router, no store.

### Components
- [ ] `<TaskForm />`: a text input, a priority `<select>` (low / medium / high) and an "Add" button
- [ ] `<TaskItem />`: takes `task: Task` plus `onToggle` and `onDelete` props. It shows the title, a checkbox for `completed`, a priority badge and a "Delete" button
- [ ] `<TaskList />`: takes `tasks: Task[]` and `.map`s them into `<TaskItem />`s. Use `task.id` as the key
- [ ] `<FilterTabs />`: "All", "Active" and "Completed" buttons
- [ ] `<TaskStats />`: shows "3 of 5 done"

### Behavior
- [ ] The `tasks: Task[]` array lives in `App` (lifting state up). Children change it only through props like `onAdd`, `onToggle` and `onDelete`
- [ ] Adding: the input is controlled, the title is trimmed and can't be empty, `id` comes from `Date.now()`, and the input clears afterward
- [ ] Toggling and deleting never mutate state: use `.map` + spread to toggle and `.filter` to delete
- [ ] The current filter is a piece of state. Use `.filter` to work out which tasks to show. Don't store a second array
- [ ] `<TaskStats />` uses `.reduce` to count completed tasks
- [ ] Show "No tasks here" when the visible list is empty
- [ ] A "Clear completed" button removes every completed task
- [ ] Style it with Tailwind. Completed tasks get `line-through`, and each priority has its own badge color

**Stretch:** double-click a title to edit it in place. Sort by priority.

---

## Phase 2: Pages & data (end of Week 3)

### Effects
- [ ] On first load, fetch starter tasks from `https://dummyjson.com/todos?limit=5`. The API returns `{ id, todo, completed, userId }`, so `.map` each one into your `Task` shape (`title: todo`, `priority: "medium"`)
- [ ] Show "Loading..." while fetching and an error message if the fetch fails
- [ ] Save `tasks` to `localStorage` whenever they change. On load, use the saved tasks if there are any, and only fetch when there aren't
- [ ] Keep `document.title` in sync: "(2) Task Tracker" when 2 tasks are left

### Routing
Wrap `<App />` in `<BrowserRouter>` in `main.tsx`, then:
- [ ] Build a `<Layout />` with a header (app name + `<NavLink>`s), `<Outlet />` and a footer that shows `<TaskStats />`
- [ ] Routes inside the layout:
  - `/` shows all tasks
  - `/active` shows active tasks
  - `/completed` shows completed tasks
  - `/tasks/:id` is a detail page for one task (title, status, priority, a "Toggle done" button and a "← Back" link)
  - `*` is a 404 page with a link home
- [ ] The filter now comes from the URL, so replace `<FilterTabs />` state with `<NavLink>`s. The active link should look different
- [ ] Each task title links to its detail page
- [ ] `/tasks/99999` shows "Task not found" instead of crashing
- [ ] Deleting a task on its detail page `useNavigate()`s back to `/`

---

## Phase 3: Global state (Week 4)

Your props are probably being passed through 3 levels by now. Time to fix that.

- [ ] Create `src/store/useTaskStore.ts` with `tasks` and the actions `addTask(title, priority)`, `toggleTask(id)`, `deleteTask(id)`, `clearCompleted()` and `setTasks(tasks)`
- [ ] Type the store: `create<TaskState>()(...)`. Keep the same no-mutation rules and return new arrays from `set()`
- [ ] Remove the task props: `<TaskForm />`, `<TaskItem />`, `<TaskStats />` and the detail page read from the store directly
- [ ] Use selectors so each component takes only what it needs: `useTaskStore((s) => s.tasks)`
- [ ] Wrap the store in `persist(..., { name: "task-tracker" })` and delete your Phase 2 localStorage `useEffect`. Refresh to check that tasks stay
- [ ] Only fetch the dummyjson starter tasks if the store is empty

**Stretch:** add a theme store (light / dark, persisted) and a toggle in the header.

---

## Done when
- [ ] Every box above is checked
- [ ] No errors or key warnings in the console
- [ ] `npm run build` passes with no TypeScript errors
