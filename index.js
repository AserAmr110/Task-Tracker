import fs from "fs";
import { args } from "./tasks.js";

const readTask = () => {
try{
  const data = fs.readFileSync("tasks.json");
  const dataJson = JSON.parse(data);
  return dataJson;
}
catch(error)
{
    return []
}
};

const addTask = (newTask) => {
  const allTasks = readTask();
  allTasks.push(newTask)
  saveTask(allTasks)
};

const saveTask = (allTasks) => {
  try {
    const dataJson = JSON.stringify(allTasks);
    fs.writeFileSync("tasks.json",dataJson);
  } catch (error) {
    console.log(error);
  }
};


const deleteTask = (task) => {
    const allTasks = readTask()
    const remainingTasks = allTasks.filter(tasks => tasks != task)
    saveTask(remainingTasks)

}


const updateTask = (task , theNewTask) => {
  const allTasks = readTask()
  if(allTasks.includes(task)){
  const updatedTasks = allTasks.map(tasks => tasks === task ? theNewTask : tasks)
  saveTask(updatedTasks)
  }
  else 
  {
    console.log('not task found')
  }

}


const listTasks = () => {
  const allTasks = readTask()
  if (allTasks.length <= 0 ){
    console.log('There is no tasks')
}
else {
  {
    let i = 0;
    allTasks.forEach(task=> {
    i = i+1
    console.log(`task ${i} : ${task}`)
  });
}
}
}
export {addTask , deleteTask , updateTask , listTasks}
