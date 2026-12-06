
export default function ProfileCard() {
 const [profile, setProfile] = useState({name: 'Anna', age: 20, city: 'Москва'});
 const increaseAge =()=>{ setProfile( 
  prev=>({...prev, age: prev.age+1}))
 }
 return (
  <>
  Имя: {profile.name},
  Возраст: {profile.age},
  Город: {profile.city}
  <button onClick={increaseAge}>Увеличить возраст</button>
  </>
 )
}

function NicknameInput() {
 const [inputData, setInput] = useState("")   
const inputChange = (event) => {
setInput(event.target.value)
}

 return (
  <>
  <input type="text" value={inputData} onChange={inputChange}/>
  Ваш ник: {inputData}
  </>
 )
}

export default NicknameInput;

function FeedbackForm() {
const [input, setInputData] = useState("Заявок пока нет")
const handleSubmit = (event) => {
 event.preventDefault()
 const formData = new FormData(event.target)
const formProps = Object.fromEntries(formData)
setInputData(`Последняя заявка: ${formProps.name} — ${formProps.message}`)

}
return (
 <>
 <form onSubmit={handleSubmit}>
  
 <input type="text" name="name"/>
 <input type="text" name="message"/>
 <button type="submit">Отправить</button>
 </form>
 <p>{input}</p>
 </>
)
}

export default FeedbackForm;

function ActionButton({label, onClick}) {
 return (
   <button onClick={onClick}>{label}</button>
  )
}

export default function OrderStatus() {
  const [status, setStatus] = useState("Новый")
const handleAccept=() => {
setStatus("В работе")
}

const handleComplete=() => {
setStatus("Готов")
}

return (
 <>
 <p>Статус заказа: {status}</p>
 <ActionButton label="Принять" onClick={handleAccept}></ActionButton>
 <ActionButton label="Завершить" onClick={handleComplete}></ActionButton>
 </>
)
}

function LikeButton() {
  const [status, setStatus] = useState(false)
  const statusChange = () => {
   setStatus(prev => !prev)
  }

  return(

   <button onClick={statusChange}><svg width="16" height="16" fill={status ? '#e0245e' : '#cccccc'}></svg> 
   {status ? "Лайк поставлен" : "Нравится"}
   </button>

  )
}

export default LikeButton;
