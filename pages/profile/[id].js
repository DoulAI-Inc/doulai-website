import { withIronSessionSsr } from "iron-session/next"
import { ironOptions } from "@/utils/ironConfig"
import { Sacramento, Playfair, Pacifico } from "next/font/google"
import { checkForUser } from "@/utils/api"
import Navbar from "@/components/Navbar"
import { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCross, faListCheck, faPenNib, faTrash, faXmark } from "@fortawesome/free-solid-svg-icons"
import { useRouter } from "next/router"

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: "400"
})

export const getServerSideProps = withIronSessionSsr(async function({req, res}) {
    let user = await checkForUser(req.session.user.username)
    console.log("User: ", user)
    req.session.user.todos = user.todos
    console.log("Session User: ", req.session.user)
    return {props: {user: user ? req.session.user : null}}
  }, ironOptions)

  export default function Profile({user}) {
    console.log("User Todos: ", user)
    const checklist = ["Drink 5 cups of water", "Exercise for 30 minutes", "Go for a walk", "Check in with obgyn"]

    const router = useRouter()
    const [isAddingTodo, setIsAddingTodo] = useState(false)
    const [todoValue, setTodoValue] = useState("")
    const [todos, setTodos] = useState(user.todos ?? [])

    const deleteTodo = async (val) => {
      let user_id = user.user_id
      let list = []
      let stillRemoving = true
      for(let i = 0; i < todos.length; i++) {
        if(todos[i] == val && stillRemoving) {
          stillRemoving = false
          continue
        }
        list.push(todos[i])
      }
      let data = await updateTodos(user_id, list)
      console.log("Data: ", data)
      if(data.success) {
          alert("Deleted todo!")
          router.reload()
          return
      } else {
          alert("Error: " + data.error)
      }
      setTodoValue("")
      setIsAddingTodo(false)
    }

    const updateTodos = async (user_id, todos) => {
      let data = await fetch("/api/todos/add", {
          method: "POST",
          headers: {
              "Content-Type": "application/json"
          },
          body: JSON.stringify({
              user_id,
              todos
          })
      }).then(res => res.json())
      return data
    }

    const addTodo = async () => {
        if(todoValue.trim() == "") {
            alert("Sorry we didn't receive any todo to add...")
            setTodoValue("")
            setIsAddingTodo(false)
            console.log("Todos: ", todos)
            return
        }
            let user_id = user.user_id
            let list = todos
            list.unshift(todoValue)
            let data = await updateTodos(user_id, list)
            console.log("Data: ", data)
            if(data.success) {
                alert("Added todo!")
                router.reload()
                return
            } else {
                alert("Error: " + data.error)
            }
            setTodoValue("")
            setIsAddingTodo(false)

    }

    return (
        <div>
          <Navbar user={user}></Navbar>
            <div className={`text-5xl font-bold mx-auto text-white text-center mt-8`}>
              <span className='font-semibold text-4xl text-teal-100'>Hey</span> {user.username}
            </div>
          <div className="w-3/4 flex mx-auto">
          <div className="w-1/2 mt-8">
          <div className="text-start text-white mt-8">
            <div className={`text-7xl font-sacramento`}>DoulAi</div>
            <div className="text-xl w-2/3">Your comprehensive guide to a healthy pregnancy</div>
          </div>
          </div>
            <div className="text-3xl font-bold mb-12 text-center bg-lightGreen px-4 py-2 rounded min-w-max mt-8 w-1/2 mx-auto">
                <span className="font-playfair">To-Do List:</span>
                <div className="flex flex-col text-lg text-gray-400 space-y-2 font-semibold">
                    {todos.map((item, i) => (
                        <div key={`todo${i}`} className="flex group px-2 py-1">
                            <input type="checkbox" className={`w-3 peer group h-3 my-auto mr-2 appearance-none bg-white checked:bg-gray-200 rounded ring-2 checked:ring-gray-200 ring-primaryGreen`} /> 
                            <span className={`peer-checked:text-gray-300`}>{item}</span>
                            <FontAwesomeIcon onClick={()=>deleteTodo(item)} className="ml-auto cursor-pointer w-4 h-4 my-auto hover:text-red-500 hover:scale-110 transition duration-300 ease-in-out" icon={faXmark}></FontAwesomeIcon>
                        </div>
                    ))}
                    {todos.length == 0 ? <div className="text-gray-400 flex flex-col text-sm"><FontAwesomeIcon className="mt-4 w-8 h-8 mx-auto text-black" icon={faPenNib}></FontAwesomeIcon><span className="text-sm w-3/4 text-center mx-auto mt-2 text-gray-400">Make your first todo today!</span></div> : <></>}
                    <button disabled={isAddingTodo} onClick={() => setIsAddingTodo(true)} className="px-4 py-2 bg-primaryPink text-white mx-auto text-sm rounded disabled:bg-stone-200 hover:bg-rose-300 transition duration-300 ease-in-out">Make a New Todo</button>
                    {isAddingTodo ? <div className="mt-6 flex flex-col">          
                        <input type="text" max={30} className="border-b-2 mx-2 text-base bg-transparent outline-none text-black font-semibold" value={todoValue} onChange={e => setTodoValue(e.target.value)} />          
                        <div className="flex space-x-2 mx-auto">
                            <button onClick={addTodo} className="px-4 py-2 mt-2 bg-blue-400 text-white text-sm rounded hover:bg-blue-500 transition duration-300 ease-in-out">Submit</button>
                            <button onClick={() => setIsAddingTodo(false)} className="px-4 py-2 mt-2 bg-red-400 text-white text-sm rounded hover:bg-rose-500 transition duration-300 ease-in-out">Cancel</button>
                        </div>
                    </div>: <></>}
                </div>
            </div>
          </div>
        </div>
        )
  }