import React from 'react'

import Cards from './component/Cards'
import User from './component/User'

const App = () => {
  // Array of objects
  const jobOpenings = [
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      name: "Google",
      datePosted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
      name: "Meta",
      datePosted: "2 weeks ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
      name: "Amazon",
      datePosted: "1 week ago",
      post: "SDE I",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$55/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
      name: "Apple",
      datePosted: "3 days ago",
      post: "iOS Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
      name: "Netflix",
      datePosted: "4 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
      name: "Microsoft",
      datePosted: "6 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$70/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
      name: "NVIDIA",
      datePosted: "10 days ago",
      post: "AI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$100/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
      name: "OpenAI",
      datePosted: "1 week ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=tesla.com&sz=128",
      name: "Tesla",
      datePosted: "2 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$80/hr",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=uber.com&sz=128",
      name: "Uber",
      datePosted: "3 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$68/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=airbnb.com&sz=128",
      name: "Airbnb",
      datePosted: "5 weeks ago",
      post: "Frontend Engineer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$88/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=linkedin.com&sz=128",
      name: "LinkedIn",
      datePosted: "12 days ago",
      post: "Software Engineer II",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$72/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
      name: "Adobe",
      datePosted: "8 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$58/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
      name: "Salesforce",
      datePosted: "2 weeks ago",
      post: "Platform Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$82/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
      name: "Oracle",
      datePosted: "6 weeks ago",
      post: "Java Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$62/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=intel.com&sz=128",
      name: "Intel",
      datePosted: "4 days ago",
      post: "Embedded Systems Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$78/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=samsung.com&sz=128",
      name: "Samsung",
      datePosted: "3 weeks ago",
      post: "Android Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=stripe.com&sz=128",
      name: "Stripe",
      datePosted: "1 day ago",
      post: "Backend Developer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$110/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=atlassian.com&sz=128",
      name: "Atlassian",
      datePosted: "9 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$64/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://www.google.com/s2/favicons?domain=palantir.com&sz=128",
      name: "Palantir",
      datePosted: "7 weeks ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$105/hr",
      location: "London, UK"
    }
  ];
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){
        return <Cards key={idx} location={elem.location} company={elem.name} post={elem.post} dateposted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} blogo={elem.brandLogo}/>
      })}
    </div>
  )
}
export default App
