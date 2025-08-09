import Link from 'next/link'

function MenuBar() {
  return (
    <div>
      
      <ul>
        <li>
          <Link href={"/home"}>Home</Link>
        </li>
        <li>About</li>
        <li>Skills</li>
        <li>
          <Link href={"/blogs"}>Blogs</Link>
        </li>
      </ul>
    </div>
  )
}

export default MenuBar
