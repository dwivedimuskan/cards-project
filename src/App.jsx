import React from 'react'
import Card from './components/card'

const App = () => {
 const info = [
  {
    clogo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    cname: 'Apple',
    date: '1 day ago',
    domain: 'Senior UI/UX Designer',
    D1: 'Part-time',
    D2: 'Senior level',
    salary: '$120/hr',
    loc: 'Mumbai, India'
  },
  {
    clogo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    cname: 'Google',
    date: '1 day ago',
    domain: 'Front End Developer',
    D1: 'Full-time',
    D2: 'Junior level',
    salary: '$200/hr',
    loc: 'Noida, India'
  },
  {
    clogo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    cname: 'Microsoft',
    date: '2 days ago',
    domain: 'Backend Developer',
    D1: 'Full-time',
    D2: 'Mid level',
    salary: '$180/hr',
    loc: 'Bangalore, India'
  },
  {
    clogo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    cname: 'Amazon',
    date: '3 days ago',
    domain: 'Product Designer',
    D1: 'Contract',
    D2: 'Senior',
    salary: '$180/hr',
    loc: 'Bangalore, India'
  }
]

   
  return (
    <div className="parent">
      {info.map((elem, index) => (
        <Card key={index} user={elem} />
      ))}
    </div>
  )
}

export default App

