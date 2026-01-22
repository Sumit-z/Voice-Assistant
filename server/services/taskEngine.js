const tasks = [];

export function handleTask(text) {
  tasks.push(text);
  return "Task noted. I will remember that.";
}
