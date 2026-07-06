import React from 'react'
import SafeDrivingInfo from './SafeDrivingInfo'
import SafeSDrivingCommonSection from '../common/SafeSDrivingCommonSection'

const SafeDrivingMain = () => {
    return (
        <>
            <SafeDrivingInfo />
            <div>
                <SafeSDrivingCommonSection
                    title="Getting a Driving License"
                    description="It is a compulsory essential to drive a vehicle legally in India."
                    points={[
                        "A driving license proves that you are legally eligible to drive.",
                        "The application can be made online/offline with required documents.",
                        "First, a learner’s license is issued for practice.",
                        "A permanent license is granted after passing the driving test",
                        "Driving without a license is illegal and punishable with fines.",
                    ]}
                    tips='Always carry a valid license while driving.'
                    imageSrc="/assets/ic_trafficrules/license-img.png"
                    bgColor="bg-blue-50"
                    imagePosition="left"
                />

                <SafeSDrivingCommonSection
                    title="Knowing Common Mistakes"
                    points={[
                        "Overspeeding increases the risk of losing vehicle control.",
                        "Not using indicators confuses other drivers.",
                        "Jumping traffic signals directly causes accidents.",
                        "Wrong-side overtaking is a major reason for crashes.",
                    ]}
                    imageSrc="/assets/ic_trafficrules/road-crash-img.png"
                    bgColor="bg-white"
                    imagePosition="right"
                    tips='Avoiding small mistakes can prevent big accidents.'
                />

                <SafeSDrivingCommonSection
                    title="Driving in Difficult Conditions"
                    description="Follow these safety measures while driving in rain, fog or night."
                    points={[
                        "Roads become slippery during rain, so reduce speed.",
                        "In fog, visibility is low—always use low-beam headlights.",
                        "Avoid using high-beam at night and stay focused.",
                        "Be patient in traffic jams and avoid frequent lane changes.",
                    ]}
                    imageSrc="/assets/ic_trafficrules/difficult.png"
                    bgColor="bg-blue-50"
                    imagePosition="left"
                    tips='Adjust your driving style according to weather and traffic conditions.'
                />

                <SafeSDrivingCommonSection
                    title="Avoid Drunk Driving"
                    points={[
                        "Alcohol reduces focus and decision-making ability.",
                        "Even small amounts can impair driving skills.",
                        "It endangers not just you but also others on the road.",
                        "Drunk driving leads to heavy fines and strict punishment.",
                    ]}
                    imageSrc="/assets/ic_trafficrules/drunk.png"
                    bgColor="bg-white"
                    imagePosition="right"
                    tips='If you’ve consumed alcohol, take a cab or let someone else drive.'
                />

                <SafeSDrivingCommonSection
                    title="Lane Driving Tips"
                    points={[
                        "Lane discipline makes traffic smoother and safer.",
                        "Always use indicators while changing lanes.",
                        "Check mirrors for vehicles behind before switching lanes.",
                        "Sudden lane changes can be dangerous for others.",
                    ]}
                    imageSrc="/assets/ic_trafficrules/lane.png"
                    bgColor="bg-blue-50"
                    imagePosition="left"
                    tips='Staying in your lane makes driving stress-free and safe.'
                />

                <SafeSDrivingCommonSection
                    title="Qualities of a Good Driver"
                    points={[
                        "Patience helps you stay calm in traffic.",
                        "Awareness keeps you alert to road conditions.",
                        "Confidence is important, but overconfidence is risky.",
                        "Discipline means following rules—even when no one is watching.",
                        "Respecting others is also a mark of a responsible driver.",
                    ]}
                    imageSrc="/assets/ic_trafficrules/gooddriver.png"
                    bgColor="bg-white"
                    imagePosition="right"
                    tips='A good driver prioritizes the safety of both self and others.'
                />
            </div>
        </>
    )
}

export default SafeDrivingMain