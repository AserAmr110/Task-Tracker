import process from 'process'
import yargs from 'yargs'
import {hideBin} from 'yargs/helpers'
import {addTask,deleteTask,updateTask , listTasks} from './index.js'

const args = yargs(hideBin(process.argv))

args.command({
     command : 'add',
     describe : 'add a new task',
     builder: {
         task: {
                describe : 'adding new task',
                demandOption: true,
                type : "string"
        }
     },

     handler({task}) {    
      addTask(task)
    }
     
}).command({
   command : 'delete',
   describe : "delete a task",
      builder : {
      task : {
         describe: 'deleting a task',
         demandOption : false , 
         type : 'string'
      }
   },
   handler({task}){
      deleteTask(task)
     
   }
}).command({
   command:'update',
   describe: 'updating a task',
   builder:{
   task:{
      command : 'update',
      describe: 'updating a task',
      demandOption : false ,
      type : 'string'
      },
   newTask:{
      describe: 'updating a task',
      demandOption : false ,
      type : 'string'
      }
   },
   handler({task , newTask}) {
      updateTask(task, newTask)
   }

      
}).command({
   command: 'list',
   describe: 'listing the tasks',
   handler()
   {
      listTasks()
   }
}
).
parse()



export {args};