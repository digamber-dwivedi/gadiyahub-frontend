import { GuardSignal, TrafficSignal } from "../type";

export const trafficSignals: TrafficSignal[] = [
  {
    id: 1,
    name: "BE ALERT",
    image: "/assets/ic_trafficrules/image079.png",
    description:
      "The Amber light gives time to vehicles to clear the road when the signal is changing from green to red. If caught in the Amber signal in the middle of a large road crossing do not press your accelerator in panic but do continue with care.",
  },
  {
    id: 2,
    name: "GO",
    image: "/assets/ic_trafficrules/image080.png",
    description:
      "If first in line, do not go tearing off at the green signal but pause to see whether vehicles from other directions have cleared the road. Sometimes you are allowed to turn left or right too, unless separate signs exist for each direction. If turning, yield the right of way to pedestrians and vehicles from other directions.",
  },
  {
    id: 3,
    name: "STEADY GREEN ARROW SIGNAL",
    image: "/assets/ic_trafficrules/image078.png",
    description:
      "Proceed with caution in the direction indicated by the arrows. Remember that you must yield to all pedestrians and vehicles already in the intersection.\n\nFlashing Red Signal: You must come to a complete stop, yield to all other traffic and to pedestrians. Proceed only when the way is clear.\n\nFlashing Amber Sign: You should slow down and proceed with caution.",
  },
  {
    id: 4,
    name: "STOP",
    image: "/assets/ic_trafficrules/image078.png",
    description:
      "Stop well before the stop line, and don’t crowd the intersection. This not only obstructs a clear view of the intersection for other road users, but also makes the zebra crossing unsafe for the pedestrians. You are allowed to turn left at the red signal unless there is a sign specifically forbidding you to do so. When turning, yield the right of way to pedestrians and vehicles from other directions.",
  },
];

export const guardSignals: GuardSignal[] = [
  {
    id: 1,
    image: "/assets/ic_trafficrules/image082.png",
    description: "To stop vehicles approaching from behind.",
  },
  {
    id: 2,
    image: "/assets/ic_trafficrules/image083.png",
    description: "To stop vehicles coming from front.",
  },
  {
    id: 3,
    image: "/assets/ic_trafficrules/image084.png",
    description:
      "To stop vehicles approaching simultaneously from front and behind.",
  },
  {
    id: 4,
    image: "/assets/ic_trafficrules/image085.png",
    description:
      "To stop vehicles approaching from the left and wanting to turn right.",
  },
  {
    id: 5,
    image: "/assets/ic_trafficrules/image086.png",
    description:
      "To stop vehicles approaching from the right to allow vehicles from the left to turn right.",
  },
  {
    id: 6,
    image: "/assets/ic_trafficrules/image087.png",
    description: "Warning signal closing all vehicles.",
  },
];
