import React from 'react'
import "./card.css"
import { Stethoscope, User, Target } from "lucide-react";

const cards = [
    {
        icon: <Stethoscope size={28} strokeWidth={1.5} />,
        title: "EHR",
        content: "At the heart of Tebra's platform is a cloud-based EHR that streamlines clinical documentation,helping you chart faster and more accurately.With AI Note Assist,your notes practially write themselves,freeing you up to focus on patient care.",
        img: "https://www.tebra.com/_next/image?url=%2Ftebranew%2F_next%2Fstatic%2Fmedia%2Fart-2.4311ff5d.png&w=1920&q=75",
        features: [
            "Complete patient history",
            "AI - generated clinical notes",
            "Electronic prescriptions",
            "Telehealth",
            "Provider scheduling",
            "Electronic labs",
            "MACRA / MIPS support"
        ]
    },
    {
        icon: <User size={28} strokeWidth={1.5} />,
        title: "Patient Experience",
        content: "Modern tools that make it easier for patients to book,communicate,and share feedback.Fully integrated with your EHR and patient communication workflows.",
        img: "https://www.tebra.com/_next/image?url=%2Ftebranew%2F_next%2Fstatic%2Fmedia%2Fart-1.a452f429.png&w=1920&q=75",
        features: [
            "Online scheduling and appointment reminders",
            "Digital intake that reduces waiting room time",
            "HIPAA-compliant two-way messaging",
            "Smart reminders that reduce no-shows"
        ]
    },
    {
        icon: <Target size={28} strokeWidth={1.5} />,
        title: "Medical Practice Marketing",
        content: "Attract new patients and grow your practice with marketing tools that manage your presence.",
        img: "https://www.tebra.com/_next/image?url=%2Ftebranew%2F_next%2Fstatic%2Fmedia%2Fart-3.cde91c9a.png&w=1920&q=75",
        features: [
            "Custom website that reflects your brand",
            "Up-to-date profiles across Google and more",
            "AI-powered replies that respond to reviews in seconds",
            "AI insights that reveal trends and improve retention"
        ]
    }
]
 export default function card() {
  return (
    <div className="container">
      {cards.map((card, index) => (
        <div key={index} className="card">
          <div className="card-content">
            <div className="card-title">
              {card.icon}
              <h3>{card.title}</h3>
            </div>

            <p className="content">{card.content}</p>

            {card.features && (
              <div className="hover-features">
                <ul>
                  {card.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <button>Learn More</button>
              </div>
            )}
          </div>

          <img src={card.img} alt={card.title} className="card-image" />
        </div>
      ))}
    </div>
  );
}
