

import Veterinary_Services from '../assets/image/Veterinary_Services.png'
import Veterinary_Services1 from '../assets/image/Veterinary_Services1.png'
import Veterinary_Services2 from '../assets/image/Veterinary_Services2.png'
import Veterinary_Services3 from '../assets/image/Veterinary_Services3.png'
import Veterinary_Services4 from '../assets/image/Veterinary_Services4.png'
import Veterinary_Services5 from '../assets/image/Veterinary_Services5.png'
import Veterinary_Services6 from '../assets/image/Veterinary_Services6.png'

//profiles
import pro from '../assets/image/pro.png'

//pet image
import Pet from '../assets/image/Pet.png'
import Pet1 from '../assets/image/Pet1.png'
import Pet2 from '../assets/image/Pet2.png'
import Pet3 from '../assets/image/Pet3.png'
import Pet4 from '../assets/image/Pet4.png'
import Pet5 from '../assets/image/Pet5.png'

export const services = [
    {
        title: "General\nCheckups",
        desc: "Routine wellness exams to help ensure your pet’s health.",
        Image: Veterinary_Services,
        path: "/general_checkups",
    },
    {
        title: "Vaccinations",
        desc: "Regular health checkups and shots to protect every stage.",
        Image: Veterinary_Services1,
        path: "/dental_examsCard",
    },
    {
        title: "Surgery",
        desc: "Routine procedures when necessary, with safe monitoring.",
        Image: Veterinary_Services2,
        path: "/vaccination_plan",
    },
    {
        title: "Dental Care",
        desc: "Expert cleaning and care to prevent oral disease early.",
        Image: Veterinary_Services3,
        path: "/pet_surgery",
    },
    {
        title: "Grooming",
        desc: "Gentle grooming for comfort, cleanliness, and confidence.",
        Image: Veterinary_Services4,
        path: "/pet_surgery",
    },
    {
        title: "Emergency\nCare",
        desc: "Urgent exams, treatment, and support when it matters.",
        Image: Veterinary_Services5,
        path: "/pet_surgery",
    },
    ];


    export const items = [
    {
        title: "General Checkups",
        desc:
        "Regular health exams are key to detecting and preventing issues before they become serious. Our checkups include:",
        bullets: [
        "Routine health exams",
        "Early disease detection",
        "Nutrition & wellness advice",
        ],
        image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80",
        featured: true,
    },
    {
        title: "Vaccinations",
        desc:
        "Regular health exams are key to detecting and preventing issues before they become serious.",
        bullets: [],
        image:
        "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=600&q=80",
        featured: false,
    },
    {
        title: "Surgery",
        desc:
        "Routine procedures when necessary, with careful monitoring and recovery support.",
        bullets: [],
        image:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80",
        featured: false,
    },
    ];

    export const features = [
  {
    title: "Experienced\nVeterinarians",
    desc: "Caring and skilled professionals.",
    Image: Veterinary_Services,

  },
  {
    title: "Modern\nEquipment",
    desc: "The best medical tools and technology",
    Image: Veterinary_Services,

  },
  {
    title: "Gentle Handling",
    desc: "Kind, stress-free care for your pets.",
    Image: Veterinary_Services,

  },
  {
    title: "Emergency\nSupport",
    desc: "Ready to help in urgent situations.",
    Image: Veterinary_Services,

  },
];


export const profiles = [
  {
    title: "Best care for my pet",
    desc: "I brought my dog here for a regular check-up, and I was truly impressed. The vet was gentle, patient, and explained everything clearly. My pet felt calm and safe the whole time.",
    img: pro,
    name: "Sophie Robson",
    location: "Los Angeles, CA",
  },
  {
    title: "Caring and professional staff",
    desc: "This veterinary clinic exceeded my expectations. The staff were friendly and attentive, and the doctor took time to answer all my questions. Highly recommend for any pet owner.",
    img: pro,
    name: "Matt Cannon",
    location: "San Diego, CA",
  },
  {
    title: "Trusted veterinary clinic",
    desc: "The care my cat received here was outstanding. The clinic is clean, well-organized, and the vets clearly love animals. I wouldn’t take my pet anywhere else.",
    img: pro,
    name: "Andy Smith",
    location: "San Francisco, CA",
  },
];

export const PETS = [
  {
    id: 1,
    name: "Buddy",
    ageLabel: "2-yrs-old",
    breed: "Golden Retriever",
    type: "Dogs",
    size: "Large",
    energy: "Medium Energy",
    desc: "Super friendly boy who loves to fetch and cuddle.",
    img: Pet,
    createdAt: "2026-01-15",
  },
  {
    id: 2,
    name: "Luna",
    ageLabel: "1-yr-old",
    breed: "Calico",
    type: "Cats",
    size: "Medium",
    energy: "Low Energy",
    desc: "Gentle and laid-back lap cat who loves sunbeams.",
    img: Pet1,
    createdAt: "2026-01-10",
  },
  {
    id: 3,
    name: "Max",
    ageLabel: "6-months",
    breed: "Tabby",
    type: "Cats",
    size: "Small",
    energy: "High Energy",
    desc: "Playful kitten full of kitten energy and ready for fun.",
    img: Pet2,
    createdAt: "2026-01-18",
  },
  {
    id: 4,
    name: "Daisy",
    ageLabel: "2-yr-old",
    breed: "Beagle Mix",
    type: "Dogs",
    size: "Small",
    energy: "Medium Energy",
    desc: "Adorable puppy looking for her forever playmates.",
    img:Pet3 ,
    createdAt: "2025-12-28",
  },
  {
    id: 5,
    name: "Oliver",
    ageLabel: "5-yr-old",
    breed: "Domestic Shorthair",
    type: "Cats",
    size: "Large",
    energy: "Low Energy",
    desc: "Calm, affectionate, senior cat who loves easy spots.",
    img:Pet4,
    createdAt: "2025-12-20",
  },
  {
    id: 6,
    name: "Rocky",
    ageLabel: "2-yr-old",
    breed: "German Shepherd",
    type: "Dogs",
    size: "Large",
    energy: "Medium Energy",
    desc: "Loyal, well trained shepherd looking for a peaceful home.",
    img: Pet5,
    createdAt: "2026-01-05",
  },
];

