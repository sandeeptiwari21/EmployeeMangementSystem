
const employees = [
  {
    id: 101,
    email: "employee1@company.com",
    password: "123",
    tasks: [
      {
        title: "Design Login UI",
        description: "Create a clean login page UI",
        date: "2026-02-05",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar",
        date: "2026-02-06",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "API Integration",
        description: "Integrate login API",
        date: "2026-02-07",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 102,
    email: "employee2@company.com",
    password: "123",
    tasks: [
      {
        title: "Create Dashboard UI",
        description: "Admin dashboard layout",
        date: "2026-02-05",
        category: "UI",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Write Unit Tests",
        description: "Test login functionality",
        date: "2026-02-06",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Optimize CSS",
        description: "Improve Tailwind styles",
        date: "2026-02-08",
        category: "Optimization",
        active: false,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 103,
    email: "employee3@company.com",
    password: "123",
    tasks: [
      {
        title: "Database Schema",
        description: "Design task schema",
        date: "2026-02-04",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Auth Middleware",
        description: "Role-based authentication",
        date: "2026-02-06",
        category: "Security",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Error Handling",
        description: "Improve API error handling",
        date: "2026-02-07",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 104,
    email: "employee4@company.com",
    password: "123",
    tasks: [
      {
        title: "Employee Profile Page",
        description: "Create profile UI",
        date: "2026-02-05",
        category: "UI",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Form Validation",
        description: "Validate task form",
        date: "2026-02-06",
        category: "Validation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Accessibility Fixes",
        description: "Improve accessibility",
        date: "2026-02-08",
        category: "UX",
        active: false,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 105,
    email: "employee5@company.com",
    password: "123",
    tasks: [
      {
        title: "Deploy Frontend",
        description: "Deploy on Vercel",
        date: "2026-02-07",
        category: "Deployment",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Performance Audit",
        description: "Lighthouse testing",
        date: "2026-02-08",
        category: "Performance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Bug Reporting",
        description: "Document known bugs",
        date: "2026-02-09",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  }
]


const admin =[
    {
          "id": 1,
    "email": "admin@company.com",
    "password": "123"
    }
]


export const  setLocalStorage = () => {
        localStorage.setItem('employees',JSON.stringify(employees))
         localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = () => {
     const employees = JSON.parse(localStorage.getItem('employees')) 
     const admin = JSON.parse(localStorage.getItem('admin'))
   console.log(employees, admin)
}