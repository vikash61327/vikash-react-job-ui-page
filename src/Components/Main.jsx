import React from 'react'
import Card from './Card'
import { CloudCog } from 'lucide-react'

const main = () => {


    let jobOpenings = [
        {
            "brandLogo": "https://png.pngtree.com/png-clipart/20230916/original/pngtree-google-logo-vector-png-image_12256710.png",
            "nameOfCompany": "Google",
            "datePosted": "5 days ago",
            "post": "Frontend Developer",
            "tag1": "Full Time",
            "tag2": "Junior Level",
            "pay": "$45/hour",
            "location": "Bangalore, India"
        },
        {
            "brandLogo": "https://png.pngtree.com/png-clipart/20190516/original/pngtree-microsoft-logo-icon-png-image_3588808.jpg",
            "nameOfCompany": "Microsoft",
            "datePosted": "7 days ago",
            "post": "Cloud Engineer",
            "tag1": "Full Time",
            "tag2": "Senior Level",
            "pay": "$65/hour",
            "location": "Hyderabad, India"
        },
        {
            "brandLogo": "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
            "nameOfCompany": "Amazon",
            "datePosted": "3 days ago",
            "post": "Data Analyst",
            "tag1": "Part Time",
            "tag2": "Junior Level",
            "pay": "$30/hour",
            "location": "Mumbai, India"
        },
        {
            "brandLogo": "https://static.vecteezy.com/system/resources/thumbnails/020/336/451/small_2x/infosys-logo-infosys-icon-free-free-vector.jpg",
            "nameOfCompany": "Infosys",
            "datePosted": "2 days ago",
            "post": "Software Engineer",
            "tag1": "Full Time",
            "tag2": "Mid Level",
            "pay": "$40/hour",
            "location": "Pune, India"
        },
        {
            "brandLogo": "https://i.pinimg.com/736x/aa/a2/45/aaa245759726ab04e968b9bff4981a52.jpg",
            "nameOfCompany": "TCS",
            "datePosted": "1 day ago",
            "post": "Backend Developer",
            "tag1": "Full Time",
            "tag2": "Junior Level",
            "pay": "$38/hour",
            "location": "Chennai, India"
        },
        {
            "brandLogo": "https://thumbs.dreamstime.com/b/meta-logo-icon-american-multinational-company-parent-organization-facebook-instagram-whatsapp-others-vector-233392134.jpg",
            "nameOfCompany": "Meta",
            "datePosted": "6 days ago",
            "post": "UI/UX Designer",
            "tag1": "Part Time",
            "tag2": "Mid Level",
            "pay": "$50/hour",
            "location": "Gurgaon, India"
        },
        {
            "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVquL6SMd5QdKOj_C6vrZR8W86eXcUJoPvlQ&s",
            "nameOfCompany": "Zoho",
            "datePosted": "4 days ago",
            "post": "DevOps Engineer",
            "tag1": "Full Time",
            "tag2": "Senior Level",
            "pay": "$55/hour",
            "location": "Coimbatore, India"
        },
        {
            "brandLogo": "https://i.pinimg.com/736x/aa/70/8d/aa708d1f97a04f6f5a208213f89e1e67.jpg",
            "nameOfCompany": "Flipkart",
            "datePosted": "8 days ago",
            "post": "QA Tester",
            "tag1": "Part Time",
            "tag2": "Junior Level",
            "pay": "$28/hour",
            "location": "Bangalore, India"
        },
        {
            "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQlGTBs_Dqli5eZHiOA3-BFK1onEnce4rg-w&s",
            "nameOfCompany": "Ola Cabs",
            "datePosted": "9 days ago",
            "post": "Mobile App Developer",
            "tag1": "Full Time",
            "tag2": "Mid Level",
            "pay": "$42/hour",
            "location": "Mumbai, India"
        },
        {
            "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjLmnGTFkCR5gLARh8nqw4ySTi9m1iMkz_Ig&s",
            "nameOfCompany": "BYJU'S",
            "datePosted": "5 days ago",
            "post": "Business Analyst",
            "tag1": "Full Time",
            "tag2": "Senior Level",
            "pay": "$48/hour",
            "location": "Bangalore, India"
        }
    ]



    return (
        <div>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', margin: 20, justifyContent: 'center' }}>
                {jobOpenings.map(function (elem, idx) {
                    return <div 
                    key={idx}>
                    <Card 
                            brandlogo={elem.brandLogo}
                            companyName={elem.nameOfCompany}
                            location={elem.location}
                            pay={elem.pay}
                            tag1={elem.tag1}
                            tag2={elem.tag2}
                            post={elem.post}
                            datePosted={elem.datePosted}
                        />
                    </div>
                })}

            </div>
        </div>
    )
}

export default main
