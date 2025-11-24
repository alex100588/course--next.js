import Link from "next/link"

const Users = () => {
  return (
    <div>

        <div><Link href="/dashboard/users/1" >User 1</Link></div>
        <div><Link href="/dashboard/users/2" >User 2</Link></div>
        <div><Link href="/dashboard/users/3" >User 3</Link></div>
        <div><Link href="/dashboard/users/4" >User 4</Link></div>
        
    </div>
  )
}

export default Users