import { useState } from 'react'

import Person from './Comonent/Person'
import './App.css'
import AddToCart from './Comonent/AddToCart'

function App() {
  const team = [
    {
      id: 1,
      img: "https://static.vecteezy.com/system/resources/previews/000/357/350/original/businessman-vector-icon.jpg",
      name: "B.Tech",
      desc: "Full Stack Developer, Flutter, AI/ML,",
      salary: 80000
    },
    {
      id: 2,
      img: "https://cdn-icons-png.flaticon.com/512/2903/2903395.png",
      name: "B.Com",
      desc: "Business Analyst, Data Analytics, Digital Marketing",
      salary: 60000
    },
    {
      id: 3,
      img: "https://th.bing.com/th/id/OIP.fd2Omut35CcRKF80f0OxSAHaHa?w=980&h=980&rs=1&pid=ImgDetMain",
      name: "B.Sc IT",
      desc: "Cyber Security, Ethical Hacking, Cloud Computing",
      salary: 75000
    },
    {
      id: 4,
      img: "https://th.bing.com/th/id/OIP.B3VBMwsIl5ZWfNMh-kYe_wHaHa?w=512&h=512&rs=1&pid=ImgDetMain",
      name: "B.Tech",
      desc:"DevOps Engineer, Cloud Architect, Backend Development, Microservices, Kubernetes, Big Data",
      salary: 85000
    },
    {
      id: 5,
      img: "https://th.bing.com/th/id/OIP.wjVM_5uxt6Gwj_47AAu5zgHaHa?w=512&h=512&rs=1&pid=ImgDetMain",
      name: "MCA",
      desc: "Software Engineer, Mobile App Development, AI Chatbots",
      salary: 78000
    },
    {
      id: 6,
      img: "https://cdn-icons-png.flaticon.com/512/4587/4587718.png",
      name: "BBA IT",
      desc: "IT Consultant, Product Manager, UX/UI Designer",
      salary: 70000
    }
  ];
  

  


const [Team, setTeam] = useState([]);

const TeamCount = Team.reduce(
  (total, person) => total + person.count,
  0
);

  const intoCart = (Person) => {
    setTeam((Members) => {
      let Have= Members.find((member) => member.id === Person.id);

      if (Have){
        return Members.map((member) =>(
          member.id === Person.id
            ? { ...member, count: member.count+ 1 }
            : member)
        );
      }else{
        return [...Members, { ...Person, count: 1 }];
      }

    });
  };
  
  const onClose = (personId) => {
    setTeam((e) => e.filter((Members) => Members.id !== personId));
  };
  const onRemove = (personId) => {
    setTeam((e) => {
      return e
        .map((Members) => {
          if (Members.id === personId) {
            return { ...Members, count: Members.count - 1 }; 
          }
          return Members;
        })
        .filter((Members) => Members.count > 0);
    });
  };


  return (
    <div  style={{paddingLeft:"10%"}}>
  <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
        {team.map((Members) => (
     <Person  

     key={Members.id}
     person={Members}
     addToCart={intoCart}
     />
        ))}
      </div>
      <AddToCart team={Team} onRemove={onRemove} onClose={onClose}/>
    </div>
  )
}

export default App
