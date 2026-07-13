import React from "react";
import "./style.css";

const ViewUsers = () => {
  const list = [
    {
      id: 1,
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      name: "Alex",
      prof: "Engineer",
      age: 19,
      type: "Premium",
    },
    {
      id: 2,
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      name: "Emma",
      prof: "Designer",
      age: 22,
      type: "Premium",
    },
    {
      id: 3,
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      name: "Daniel",
      prof: "Developer",
      age: 24,
      type: "Premium",
    },
    {
      id: 4,
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      name: "Sophia",
      prof: "Teacher",
      age: 27,
      type: "Premium",
    },
    {
      id: 5,
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      name: "Michael",
      prof: "Doctor",
      age: 31,
      type: "Premium",
    },
    {
      id: 6,
      avatar: "https://randomuser.me/api/portraits/women/6.jpg",
      name: "Olivia",
      prof: "Nurse",
      age: 25,
      type: "Premium",
    },
    {
      id: 7,
      avatar: "https://randomuser.me/api/portraits/men/7.jpg",
      name: "James",
      prof: "Photographer",
      age: 29,
      type: "Premium",
    },
    {
      id: 8,
      avatar: "https://randomuser.me/api/portraits/women/8.jpg",
      name: "Mia",
      prof: "Writer",
      age: 23,
      type: "Premium",
    },
    {
      id: 9,
      avatar: "https://randomuser.me/api/portraits/men/9.jpg",
      name: "Ethan",
      prof: "Chef",
      age: 28,
      type: "Premium",
    },
    {
      id: 10,
      avatar: "https://randomuser.me/api/portraits/women/10.jpg",
      name: "Charlotte",
      prof: "Lawyer",
      age: 30,
      type: "Premium",
    },
    {
      id: 11,
      avatar: "https://randomuser.me/api/portraits/men/11.jpg",
      name: "Benjamin",
      prof: "Pilot",
      age: 34,
    },
    {
      id: 12,
      avatar: "https://randomuser.me/api/portraits/women/12.jpg",
      name: "Amelia",
      prof: "Architect",
      age: 26,
    },
    {
      id: 13,
      avatar: "https://randomuser.me/api/portraits/men/13.jpg",
      name: "Lucas",
      prof: "Programmer",
      age: 21,
    },
    {
      id: 14,
      avatar: "https://randomuser.me/api/portraits/women/14.jpg",
      name: "Grace",
      prof: "Dentist",
      age: 33,
    },
    {
      id: 15,
      avatar: "https://randomuser.me/api/portraits/men/15.jpg",
      name: "Henry",
      prof: "Police Officer",
      age: 35,
    },
    {
      id: 16,
      avatar: "https://randomuser.me/api/portraits/women/16.jpg",
      name: "Ava",
      prof: "Accountant",
      age: 24,
    },
    {
      id: 17,
      avatar: "https://randomuser.me/api/portraits/men/17.jpg",
      name: "Jack",
      prof: "Mechanic",
      age: 32,
    },
    {
      id: 18,
      avatar: "https://randomuser.me/api/portraits/women/18.jpg",
      name: "Lily",
      prof: "Journalist",
      age: 28,
    },
    {
      id: 19,
      avatar: "https://randomuser.me/api/portraits/men/19.jpg",
      name: "David",
      prof: "Firefighter",
      age: 36,
    },
    {
      id: 20,
      avatar: "https://randomuser.me/api/portraits/women/20.jpg",
      name: "Emily",
      prof: "Pharmacist",
      age: 27,
    },
  ];

  return (
    <div className="box">
      {list.map((item) => {
        return (
          <div
            key={item.id}
            className="block"
            onClick={() => console.log(item)}
          >
            <div className="img">
              <img src={item.avatar} alt={item.name} />
            </div>
            <div className="text">
              <h3>{item.name}</h3>
              <p>{item.age} years old</p>
              <p>{item.type}</p>
              <p>{item.prof}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ViewUsers;
