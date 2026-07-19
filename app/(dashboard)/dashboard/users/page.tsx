import Link from "next/link"

const Users = () => {
  return (

    <div>
            <h1>User Dashboard page</h1>

      <Link href="/dashboard/users/1">User 1</Link>
      <Link href="/dashboard/users/2">User 2</Link>
      <Link href="/dashboard/users/3">User 3</Link>
    </div>

  )
}

export default Users