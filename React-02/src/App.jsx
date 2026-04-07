import Center from './components/Center'
import Navbar from './components/Navbar'

const App = () => {

  const people = [
  {
    img: "https://images.unsplash.com/photo-1774413768903-057eb084133b?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "A dedicated software engineer who loves solving complex architectural challenges daily.",
    tag: "Average",
    color: "voilet"
  },
  {
    img: "https://images.unsplash.com/photo-1774101332024-753579060445?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Graphic designer with a passion for creating vibrant and engaging visual identities.",
    tag: "Satisfied",
    color: "blue"
  },
  {
    img: "https://images.unsplash.com/photo-1774294067490-b7e2a5964cf5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "An enthusiastic chef exploring the fusion of traditional and modern culinary arts.",
    tag: "Unsatisfied",
    color: "orange"
  },
  {
    img: "https://images.unsplash.com/photo-1724710152067-f5cda1ed9820?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Travel blogger documenting hidden gems and local cultures across the entire globe.",
    tag: "Satisfied",
    color: "blue"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1680293891955-036cda630b2e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Professional athlete focusing on high-performance training and mental health awareness advocacy.",
    tag: "Average",
    color: "voilet"
  },
  {
    img: "https://images.unsplash.com/photo-1774128089578-62b9454c0697?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Data analyst interpreting complex trends to help businesses make informed strategic decisions.",
    tag: "Unsatisfied",
    color: "orange"
  },
  {
    img: "https://images.unsplash.com/photo-1773493017440-a173056a728f?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Environmental activist working tirelessly to promote sustainable living in urban community spaces.",
    tag: "Satisfied",
    color: "blue"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Freelance writer crafting compelling stories bridging the gap between technology and humanity.",
    tag: "Average",
    color: "voilet"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1682432239007-42aa47cf65ee?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "High school teacher committed to fostering a creative and inclusive learning environment.",
    tag: "Unsatisfied",
    color: "orange"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Marketing specialist helping small brands find their unique voice in competitive markets.",
    tag: "Satisfied",
    color: "blue"
  }
];

  return (
    <div className='h-screen w-full'>
      <Navbar />
      <Center users={people} />
    </div>
  )
}

export default App