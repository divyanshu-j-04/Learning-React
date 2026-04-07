import Card from "./Card";

const App = () => {
  const users = [
    {
      username: "user1",
      bio: "Loves coding exploring nature reading books and learning new skills",
      image:
        "https://plus.unsplash.com/premium_photo-1774256061365-dbc4c1aeae6e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user2",
      bio: "Passionate about music art travel photography and creative storytelling daily",
      image:
        "https://images.unsplash.com/photo-1669909981138-ddba075a1b79?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user3",
      bio: "Enjoys gaming building projects solving problems and sharing knowledge online",
      image:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user4",
      bio: "Fitness enthusiast who loves running hiking and maintaining healthy lifestyle",
      image:
        "https://images.unsplash.com/photo-1522152302542-71a8e5172aa1?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user5",
      bio: "Tech geek fascinated by AI blockchain startups and futuristic innovations",
      image:
        "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user6",
      bio: "Food lover experimenting recipes tasting cuisines and sharing cooking experiences",
      image:
        "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user7",
      bio: "Traveler exploring cultures meeting people capturing memories across different countries",
      image:
        "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user8",
      bio: "Designer creating visuals animations and user friendly digital experiences daily",
      image:
        "https://images.unsplash.com/photo-1521898284481-a5ec348cb555?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user9",
      bio: "Student focused on studies growth discipline and achieving long term goals",
      image:
        "https://plus.unsplash.com/premium_photo-1681823043769-a7c20809a756?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      username: "user10",
      bio: "Entrepreneur building ideas solving real problems and scaling impactful businesses",
      image:
        "https://images.unsplash.com/flagged/photo-1575227057258-50cb9bffb1af?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-black p-5 flex gap-5 flex-wrap shrink-0">
      {users.map(function (users) {
        return (
          <Card username={users.username} bio={users.bio} image={users.image} />
        );
      })}
    </div>
  );
};

export default App;
