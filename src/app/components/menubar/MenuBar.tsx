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
         <li>
          <Link href={"#"}>Skills</Link>
        </li>
         <li>
          <Link href={"#"}>Contact</Link>
        </li>
        
      </ul>
    </div>
  )
}

export default MenuBar
