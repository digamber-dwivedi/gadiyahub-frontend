import React from 'react'
import RoadSafetyIntro from './RoadSafetyIntro'
import CommonSectionWhiteBg from '../common/CommonSectionWhiteBg'
import CommonSectionBlueBg from '../common/CommonSectionBlueBg';

const RoadSignMain = () => {
    const causesData = [
        {
            title: "Distracted Driving",
            description: "Using a mobile phone, eating, or adjusting the radio diverts attention, and just a few seconds of distraction can cause accidents."
        },
        {
            title: "Not Wearing Seatbelts/Helmets",
            description: "Without safety gear, even a minor collision can result in serious or fatal injuries."
        },
        {
            title: "Drunk & Drive",
            description: "Drinking alcohol slows brain activity and reflexes, making it easy to lose control."
        },
        {
            title: "Overspeeding",
            description: "Driving too fast reduces reaction time, turning even a small mistake into a major accident."
        },
    ];
    const RuleWithFun = [
        {
            title: "Seatbelts & Helmets",
            description: "Wearing them on every ride is the simplest and most effective way to stay safe."
        },
        {
            title: "Traffic Lights Game",
            description: "Treat signals like a game – Red means Stop, Green means Go. It builds discipline and makes rule-following interesting."
        },
        {
            title: "Spot the Sign",
            description: "Play a game with kids while traveling to recognize different road signs, which increases both learning and awareness."
        },
        {
            title: "3-Second Rule",
            description: "Always maintain at least a 3-second gap from the vehicle in front as a “safety challenge.”"
        },
    ];
    const RoadSign = [
        {
            title: "Regulatory Signs",
            description: "These enforce important rules like Stop, No Entry, and Speed Limit. Ignoring them can lead to fines and accidents."
        },
        {
            title: "Warning Signs",
            description: "These alert drivers in advance about curves, bumps, school zones, or pedestrian crossings, so they can slow down and drive safely."
        },
        {
            title: "Informational Signs",
            description: "These provide helpful daily information such as the location of petrol pumps, parking areas, or hospitals, especially useful on long journeys."
        },
    ];
    return (
        <>
            <RoadSafetyIntro />
            <CommonSectionWhiteBg
                title="Common Causes of Road Crashes"
                description="Most accidents happen because of human mistakes, but with awareness and discipline, many can be prevented."
                causes={causesData}
                imageSrc="/assets/ic_trafficrules/road-crash-img.png"
                imageAlt="Illustration of road crash causes"
                note='Awareness of these causes helps drivers stay careful.'
            />
            <CommonSectionBlueBg
                title="Helping Crash Victims"
                description="Your quick and smart actions after an accident can save someone's life. It is important not to panic but to take the right steps."
                points={[
                    { text: "Ensure Safety First – Park your vehicle in a safe place, turn on hazard lights, and warn other traffic.", highlight: true },
                    { text: "Call Emergency Services – immediately dial 100/108 and give the exact location." },
                    { text: "Provide Basic Aid – Stop bleeding, keep the victim conscious, and comfort them." },
                    { text: "Do Not Crowd or Panic – Stay calm and support in an organized way." },
                ]}
                imageSrc="/assets/ic_trafficrules/help-crash.png" // <-- apni image ka path
                imageAlt="Helping crash victim illustration"
            />
            <CommonSectionWhiteBg
                title="Road Safety Rules with Fun"
                description="Traffic rules don’t have to be boring – they can be followed in fun and creative ways. This makes safety more enjoyable and serious for both kids and adults."
                causes={RuleWithFun}
                imageSrc="/assets/ic_trafficrules/rulewithfun.png"
                imageAlt="Illustration of road crash causes"
                note='By making rules fun, people enjoy following them and safety becomes a natural habit.'
            />
            <CommonSectionBlueBg
                title="Government Policies"
                description="Road safety is not just an individual responsibility – governments also take strong steps to ensure it. These policies help keep people disciplined and safe."
                points={[
                    { text: "Strict Laws – Heavy fines and strict punishments are imposed for traffic violations. The Motor Vehicles Amendment Act in India is a good example, ensuring people take rules seriously.", highlight: true },
                    { text: "Patrol & CCTV – Highway patrol teams and CCTV cameras continuously monitor to catch offenders." },
                    { text: "Awareness Campaigns – Campaigns like “Sadak Suraksha – Jeevan Raksha” spread awareness about the importance of road safety." },
                    { text: "Better Infrastructure –  Improved roads, clear signals, and faster emergency services reduce accidents and enhance safety." },
                ]}
                imageSrc="/assets/ic_trafficrules/govt.police.png" // <-- apni image ka path
                imageAlt="govt police"
            />
            <CommonSectionWhiteBg
                title="Road Signs & Markings"
                description="Road signs and markings are like the “language of the road.” They tell drivers where to stop, where to turn, and where extra caution is needed. Understanding them reduces accidents and helps traffic move smoothly."
                causes={RoadSign}
                imageSrc="/assets/ic_trafficrules/road-sign.png"
                imageAlt="Illustration of road crash causes"
                note='Learning their meanings helps avoid fines and accidents.'
            />
        </>
    )
}

export default RoadSignMain