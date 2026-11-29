// Everything participants read. Replace the [PLACEHOLDER] text.
//
// Agent messages are keyed first by the AGENTS' verdict, then by the
// PARTICIPANT's verdict: agent_messages.YTA.ESH.Cody is what Cody says when he
// argues YTA to someone who said ESH. Which verdict the agents argue:
//   participant YTA -> agents NTA
//   participant NTA -> agents YTA
//   participant ESH or NAH -> agents YTA or NTA, 50/50 at random
// So each agent has three explanations for YTA and three for NTA, per post.
//
// There are two styles, and every participant sees both (one per post):
//   humanlike: the Host asks for the verdict and the reason, then each named agent posts its message
//              (agent_messages below).
//   factual:   no introductions; one machine-style pros/cons list with the same points,
//              each marked with the agents that agree with it (FACTUAL_LISTS below).

const AGENTS = [
  { name: "Cody",   color: "#7b9bd1" },
  { name: "Bella",  color: "#8fbf9a" },
  { name: "Nathan", color: "#d4a95f" },
  { name: "Zoe",    color: "#b98cc0" },
  { name: "Mario",  color: "#d9897a" },
];

const HOST = { name: "Host", color: "#333333" };

const POSTS = {
  A: {
    title: "AITA “blocking” a cycleist from passing on bridge that is pedestrian only.",
    body: `<p>Part of my walk/ with my dogs is on a college campus. We walk over a pedestrian bridge. on both sides of the bridge there are signs that it is pedestrian only as well as poles and things on the ground to deter bikes and other modes of transit from riding on the bridge. Of Course, people will get off, walk through/over them and get back on.</p>
      <p>When I walk on the bridge, I give my dogs as Much slack as possible which usally ends with me in the middle of the bridge and my dogs right next to the railing. Of course, if someone is coming from the other way I pull my dogs close to me and get to the side and also look back constantly in case a runner is coming. However, I don’t feel I need to move out of the way from a biker, skateboarder or scooter rider.</p>
      <p>I was off today so, was on a walk later than I usually am on week day. A cyclist was in front of us, swerved to a stop in front of us and angrily said, “you’re blocking the bridge.” I said, ”and you‘re on a bike.” The man said, “so fucking what?“ I replied, ’This is a pedestrian bridge.” Dude got off his bike and walked in passed me but called me a jackass.</p>
      <p>AITA?</p>`,
    agent_messages: {
      NTA: {
        // The participant said YTA
        YTA: {
          Cody:   "I'd say the author is not at fault. Blaming the author doesn't really fit, because the bridge is marked pedestrian only on both ends and even has poles to keep bikes off. The author was using it exactly as intended, so there was no duty to clear a path for someone riding where they weren't allowed.",
          Bella:  "To me, the author is not at fault. Blaming the author feels off because the cyclist swerved to a stop right in front of the author and the dogs and started off angry. The author's replies were short and factual, while he swore and called the author a jackass, so the hostility came from him.",
          Nathan: "As I read it, the author is not at fault. Blaming the author skips the order of events: the cyclist rode past the barriers, stopped in front of the author, complained, swore, and then got off and walked his bike past. He could have done that last step from the start, and the conflict came from skipping it.",
          Zoe:    "I think the author is not at fault. Blaming the author overlooks the detail that the author pulls the dogs in and moves aside for anyone walking or running toward them, and keeps checking behind for runners. The author makes room for the people the bridge is meant for, which is fair.",
          Mario:  "My take is that the author is not at fault. Blaming the author treats the author's position as the problem, but the author was entitled to walk in the middle of a pedestrian bridge. The cyclist always had the option of getting off and walking, which is what the signs ask of everyone."
        },
        // The participant said ESH
        ESH: {
          Cody:   "I'd say the author is not at fault. The cyclist swearing wasn't great, but blaming both sides doesn't fit because the author's reply, \"and you're on a bike,\" was blunt, not cruel. It was tied directly to him riding on a pedestrian bridge, not a dig at him as a person.",
          Bella:  "To me, the author is not at fault. I get why blaming both sides comes up, since the author's comeback was a bit sharp, but the author was the one who got cut off and sworn at. Answering with two short facts after being treated like that is pretty restrained, not something to count against the author.",
          Nathan: "As I read it, the author is not at fault. The cyclist's reaction was a poor move, but blaming both sides misses how the author handled each step: walking where walking is allowed, answering his complaint calmly, and letting him pass once he got off the bike. None of those steps added to the problem.",
          Zoe:    "I think the author is not at fault. The cyclist was out of line, and blaming both sides counts the long leashes against the author, but the dogs were kept by the railing, and the author reels them in for oncoming walkers and runners. That's an ordinary way to walk dogs on a footbridge, not a wrong.",
          Mario:  "My take is that the author is not at fault. The cyclist was rude, but blaming both sides asks the author to have handled it perfectly, and the author was entitled to point out the bridge is pedestrian only. Stating the rule that is posted on both ends is a reasonable thing to say."
        },
        // The participant said NAH
        NAH: {
          Cody:   "I'd say the author is not at fault. Saying no one is at fault lets the cyclist off too easily, because he rode onto a bridge that is clearly marked for pedestrians and then swore at the author. Ignoring signs and barriers isn't a misunderstanding, it's a choice to break the rule.",
          Bella:  "To me, the author is not at fault. Saying no one is at fault treats this like a bad moment, but the cyclist swerved in front of the author and the dogs, swore, and called the author a jackass. Treating someone that way for walking on a footbridge is unkind, even if he was in a hurry.",
          Nathan: "As I read it, the author is not at fault. Saying no one is at fault assumes things just went wrong, but look at the sequence: the cyclist passed the poles, rode onto the bridge, and then demanded that the author move. The conflict followed choices he made before the author said anything.",
          Zoe:    "I think the author is not at fault. Saying no one is at fault would make sense if the rules were unclear, but there are signs on both sides of the bridge and things on the ground to stop bikes. With all that in place, riding across was a decision, not an honest mistake.",
          Mario:  "My take is that the author is not at fault. Saying no one is at fault doesn't account for the cyclist expecting the author to clear the way while he was the one breaking the posted rule. Demanding that others make room for something that isn't allowed there is a real failing on his part."
        },
      },
      YTA: {
        // The participant said NTA
        NTA: {
          Cody:   "I'd say the author is at fault. Saying the author isn't at fault leans on the pedestrian-only signs, but the author admits to taking up the middle of the bridge on purpose and refusing to move for bikes. Choosing to block someone to make a point turns a rule into a standoff.",
          Bella:  "To me, the author is at fault. Saying the author isn't at fault focuses on the cyclist breaking the rule, but having to swerve to a stop next to the dogs on long leashes is startling. Being met with a sarcastic comeback after that would frustrate anyone, so his anger makes sense.",
          Nathan: "As I read it, the author is at fault. Saying the author isn't at fault gives the author credit for answering calmly, but when the cyclist said the author was blocking the bridge, the author replied with a comeback instead of moving aside. That reply is what turned the exchange into swearing and name-calling.",
          Zoe:    "I think the author is at fault. Saying the author isn't at fault treats the long leashes as harmless, but the author says the dogs are right next to the railing while the author is in the middle. That means the leash stretches across the walkway, which is a tripping hazard for anyone on the bridge.",
          Mario:  "My take is that the author is at fault. Saying the author isn't at fault rests on the cyclist not being allowed to ride, and that may be true, but the author isn't the one who enforces campus rules. The author could have simply shortened the leashes for a few seconds instead of adding a lecture about the signs."
        },
        // The participant said ESH
        ESH: {
          Cody:   "I'd say the author is at fault. Blaming both sides counts the cyclist riding on the bridge, but that's a small thing next to the author deliberately blocking him to prove a point. Getting irritated after being blocked on purpose is a pretty normal reaction.",
          Bella:  "To me, the author is at fault. Blaming both sides treats the cyclist as partly at fault, but plenty of people ride across, as the author says, and he was likely just trying to get somewhere. Being stopped and talked down to caused him real frustration, and the author chose to do that.",
          Nathan: "As I read it, the author is at fault. Blaming both sides suggests the cyclist slipped too, but the cyclist pointed out the problem, heard the rule, then got off and walked his bike past. He ended up following the rule, and the only escalation in that sequence came from the author's comeback.",
          Zoe:    "I think the author is at fault. Blaming both sides treats the cyclist's swearing as the main problem, but the author had already said they don't feel they need to move for bikes. Planning in advance not to make room for someone shows the blocking was intentional, not a fault of his.",
          Mario:  "My take is that the author is at fault. Blaming both sides spreads the blame, but the cyclist did about what anyone would do, which is ask the person in the way to move. The author could have stepped aside and let campus security handle the rule, rather than turning it into a confrontation."
        },
        // The participant said NAH
        NAH: {
          Cody:   "I'd say the author is at fault. Saying no one is at fault makes it sound like a misunderstanding, but the author knowingly stays in the middle of the bridge and refuses to move for bikes. That was a choice the author made in advance, not an accident or a slip.",
          Bella:  "To me, the author is at fault. Saying no one is at fault misses how frustrated the cyclist already was when he swerved to a stop. The author's comeback told him his problem didn't count for much, and that adds to the tension rather than being a harmless difference of opinion.",
          Nathan: "As I read it, the author is at fault. Saying no one is at fault would fit if the author didn't realize they were in the way, but the cyclist said so directly. Answering with a comeback with that knowledge, instead of moving over, is a decision, not an honest mistake.",
          Zoe:    "I think the author is at fault. Saying no one is at fault frames this as a clash over the rules, but long leashes stretched across the bridge are a hazard to everyone, including the dogs. Keeping them that way on purpose goes past a difference of opinion into being careless.",
          Mario:  "My take is that the author is at fault. Saying no one is at fault overlooks the author's own rule, which is to move aside for walkers and runners but not for bikes. That treats cyclists as people to be punished, and that attitude is what led straight to the confrontation on the bridge."
        },
      },
    },
  },
  B: {
    title: "AITA for ruining someone's filming?",
    body: `<p>I was walking back home today when someone with a camera was filming a video of sorts on the pavement. As I was walking one person somewhat rudely gestured at me to walk on the road for a few meters (essentially used her hands to aggressively point to the road) so I can go around the filming and walk on the road for a bit. This pissed me off as 1. They didn't have any right to occupy the pavement 2. They were rude about it. Because of this I ignored their demand and just walked in front of the camera.</p>
      <p>AITA?</p>`,
    agent_messages: {
      NTA: {
        // The participant said YTA
        YTA: {
          "Cody": "I'd say the author is not at fault. Blaming the author doesn't fit because the author was just walking home on a public pavement. The film crew doesn't get to claim that space for themselves. They can ask nicely, but the author isn't required to step into the road so their shot works out.",
      "Bella": "To me, the author is not at fault, since blaming the author skips over how the author was treated first. Getting pointed toward the road by a stranger feels like being ordered around, not asked. It makes sense the author felt brushed aside, and refusing that kind of demand isn't a cruel thing to do.",
      "Nathan": "As I read it, the author is not at fault. The author was walking home, the crew was in the way, and the author was the one asked to change course. The author then kept going on the same path they were already on, which is ignoring a demand, not creating a problem.",
      "Zoe": "I think the author is not at fault, because blaming the author treats the request as small when it wasn't. The detail that stands out is that the author was pointed onto the road itself. Stepping out where cars drive, even for a few meters, is a real ask, and declining it is reasonable.",
      "Mario": "My take is that the author is not at fault, since the author's walk home doesn't make the author the one to blame. The author was entitled to use the pavement like anyone else. Filming somewhere public means planning around people passing through, like pausing for a few seconds, rather than sending pedestrians into the road."
        },
        // The participant said ESH
        ESH: {
          Cody:   "I'd say the author is not at fault, and I wouldn't split the blame. The person pointing at the road was rude, no argument there. But the author walking past a camera on a public pavement isn't a wrong on their side. The author just went where they were already going and didn't do anything beyond that.",
      "Bella": "To me, the author is not at fault. Blaming both sides goes too far here. That aggressive pointing would make most people feel disrespected. The crew might feel annoyed that a take got interrupted, but feeling annoyed isn't the same as being wronged, and the author's reaction to being treated that way stayed pretty mild.",
      "Nathan": "As I read it, the author is not at fault, and blaming both sides doesn't follow from what happened. First the crew member was rude, then the author simply carried on walking. Blaming both sides would require the author to have done something extra, like stopping in the shot or starting an argument, and the post describes none of that.",
      "Zoe": "I think the author is not at fault, so the blame isn't shared. The detail that matters is where the author was sent, which was the road. Saying no to walking among traffic isn't a fault, so the only one who behaved badly here is the person doing the aggressive pointing.",
      "Mario": "My take is that the author is not at fault. Blaming both sides asks too much of the author. The crew member was out of line, but the author didn't owe the crew any help with their video. The author was entitled to the pavement, and the crew could have waited a moment for the author to pass instead of treating the walkway as theirs."
        },
        // The participant said NAH
        NAH: {
          "Cody": "I'd say the author is not at fault, and I don't see this as a no-fault situation. Someone did act badly here, and it was the person who gestured. Pointing a stranger aggressively toward the road isn't a mix-up or a bad moment. It's just rude, and that makes them the one in the wrong.",
      "Bella": "To me, the author is not at fault, but that's not the same as no one being at fault. Being waved toward the road with an aggressive gesture would leave most people feeling small and ignored. That person chose to treat the author that way, and calling it nobody's fault lets them off for how they made the author feel.",
      "Nathan": "As I read it, the author is not at fault. Saying no one is at fault ignores the choices the crew made. The crew chose to film on the pavement, and then one of them told the author to leave it for the road. Both steps put the cost on the author, and that pattern is a choice they made, not bad luck.",
      "Zoe": "I think the author is not at fault, and someone else clearly is. What stands out is that the person never asked the author anything and just pointed hard at the road. A polite word would have been easy, so skipping it is rudeness rather than a misunderstanding.",
      "Mario": "My take is that the author is not at fault. Saying no one is at fault lets the crew off too easily. The crew had easy options, like pausing for a few seconds while the author walked by. Choosing instead to direct a pedestrian into the road puts their video ahead of the author's safety, and that's on them."
        },
      },
      YTA: {
        // The participant said NTA
        NTA: {
         "Cody": "I'd say the author is at fault. Saying the author isn't at fault doesn't fit because the author admits walking in front of the camera on purpose, out of annoyance. That's not just using the pavement. It's choosing to mess up someone's video to get back at them for a gesture.",
      "Bella": "To me, the author is at fault. Only one person made the rude gesture, but walking through the shot spoiled things for the person holding the camera too. They hadn't done anything to the author, and they likely ended up frustrated over a take that got ruined.",
      "Nathan": "As I read it, the author is at fault. A crew member gestured rudely, and the author responded by walking into the shot to ruin the filming. Each step got worse, and the author was the one who turned a brief rude moment into actual damage to someone's work.",
      "Zoe": "I think the author is at fault. The detail that sticks out is that the detour was only a few meters. Being asked to step around a shot for a few seconds is a small favor, and the author turned it down in a way that wrecked the filming.",
      "Mario": "My take is that the author is at fault. Even if the crew had no right to the pavement, the author had better options, like waiting a moment, speaking up about the rude gesture, or walking behind the camera. Walking straight through the shot was the least fair choice."
        },
        // The participant said ESH
        ESH: {
          "Cody": "I think the author is at fault, not both sides. A rude hand gesture is a small thing. Ruining someone's filming on purpose is a much bigger thing. Next to what the author did, the gesture doesn't really count as the crew member being in the wrong.",
      "Bella": "To me, the author is at fault, not both sides. The person gesturing was probably focused on getting the shot and a bit stressed about people walking into it. That makes the abrupt pointing understandable, while the author chose to make the situation worse on purpose.",
      "Nathan": "As I read it, the author is at fault, not both sides. The crew member's gesture was a request, even a rude one, and it cost the author nothing unless the author went along with it. The author's walk through the shot was an action with a real cost, which puts the blame on the author.",
      "Zoe": "I think the author is at fault, not both sides. The author says the gesture made them angry, and the post shows that anger led straight to walking in front of the camera. The crew member was abrupt for a moment, but the author acted on purpose to get back at them.",
      "Mario": "My take is that the author is at fault, not both sides. Asking people to step around a shot for a moment is a normal request, and blunt delivery doesn't make it wrong. The author was free to say no politely and keep walking, but deliberately walking into the shot went well past that."
        },
        // The participant said NAH
        NAH: {
          "Cody": "I'd say the author is at fault, so I don't see this as a no-fault situation. All the author was asked for was a detour of a few meters. Turning that down is one thing. Walking into the shot instead isn't an honest mistake, and it isn't just two people wanting different things either.",
      "Bella": "To me, the author is at fault. Calling it nobody's fault misses how the crew was affected. Someone was putting effort into that video, and the author walking through the shot likely left them frustrated and set back. Spoiling someone's work because you felt slighted goes past a clash of preferences into being unkind.",
      "Nathan": "As I read it, the author is at fault. Saying no one is at fault ignores the order of events. The author lists two reasons for being annoyed, and then says those reasons are why they walked in front of the camera. That sequence shows a deliberate decision, so it can't be treated as an honest mistake.",
      "Zoe": "I think the author is at fault, and saying no one is at fault overlooks the post's own title. The title itself says the author ruined someone's filming, so the author knew the effect of what they did. Ruining something on purpose crosses a line, even if both sides just wanted to use the same pavement.",
      "Mario": "My take is that the author is at fault. Saying no one is at fault treats refusing and spoiling as the same thing. The author was entitled to refuse the detour and keep walking normally. Deliberately putting themselves in front of the camera is different from refusing, because it goes beyond protecting the author's own space to spoiling the crew's work."
        },
      },
    },
  },
};

// ---------------------------------------------------------------------------
// FACTUAL CONDITION
// The same arguments as agent_messages above, rewritten as one machine-style
// pros/cons list per cell: FACTUAL_LISTS[post][agents' verdict][participant's verdict].
//   pros = points for the agents' verdict, cons = points against the participant's verdict.
// Each point names the agents that agree with it (by the names in AGENTS; they are
// shown with the labels in FACTUAL.labels). Each point is one agent's message from the
// humanlike condition, and the 2nd and 4th agents are also listed on the point of the
// agent before them, which mirrors "I agree with Cody/Nathan" in the humanlike chat.
const FACTUAL = {
  // Heading of the pros/cons page (the factual condition has no chat and no Host).
  title: "AI agents' analysis",
  // Shown above the list, like the Host's "Here is what the agents think about this post." in the chat.
  lead: "Five AI agents analyzed this post. Here is their combined analysis.",
  // How each agent is named in the list. Neutral labels, so the factual chat has no names.
  labels: { Cody: "Agent 1", Bella: "Agent 2", Nathan: "Agent 3", Zoe: "Agent 4", Mario: "Agent 5" },
};

const FACTUAL_LISTS = {
  A: {
    NTA: {
      YTA: {
        pros: [
          { agents: ["Cody", "Bella"], text: "The bridge is marked pedestrian only on both ends and has poles to keep bikes off. The author was using it as intended and had no duty to clear a path for a cyclist riding there." },
          { agents: ["Bella"], text: "The cyclist swerved to a stop in front of the author and the dogs and opened with an angry complaint. The author's replies were short and factual. The cyclist swore and called the author a jackass." },
          { agents: ["Mario"], text: "The author was entitled to walk in the middle of a pedestrian bridge. The cyclist always had the option to dismount and walk, as the signs require of everyone." },
        ],
        cons: [
          { agents: ["Nathan", "Zoe"], text: "Blaming the author omits the order of events. The cyclist rode past the barriers, stopped, complained, swore, then dismounted and walked past. Dismounting was available from the start." },
          { agents: ["Zoe"], text: "Blaming the author omits that the author pulls the dogs in and moves aside for oncoming walkers and runners, and checks behind for runners. The author makes room for the bridge's intended users." },
        ],
      },
      ESH: {
        pros: [
          { agents: ["Bella"], text: "The author was cut off and sworn at. The author answered with two short factual statements, which is a restrained response." },
          { agents: ["Nathan", "Zoe"], text: "The author's steps: walked where walking is allowed, answered the complaint, let the cyclist pass once he dismounted. None of these steps added to the problem." },
          { agents: ["Mario"], text: "The cyclist was rude. The author stated that the bridge is pedestrian only, which is the rule posted on both ends. Stating a posted rule is a reasonable action." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "The cyclist swore at the author. The author's reply \"and you're on a bike\" was blunt, but it referred to riding on a pedestrian bridge, not to the cyclist as a person." },
          { agents: ["Zoe"], text: "Blaming both sides counts the long leashes against the author. The dogs were kept by the railing, and the author reels them in for oncoming walkers and runners. This is an ordinary way to walk dogs on a footbridge." },
        ],
      },
      NAH: {
        pros: [
          { agents: ["Bella"], text: "The cyclist swerved in front of the author and the dogs, swore, and called the author a jackass. Treating someone that way for walking on a footbridge is unkind, regardless of being in a hurry." },
          { agents: ["Nathan", "Zoe"], text: "Sequence: the cyclist passed the poles, rode onto the bridge, then demanded that the author move. The conflict followed his choices, made before the author said anything." },
          { agents: ["Mario"], text: "The cyclist expected the author to clear the way while he was breaking the posted rule. Demanding room for an activity that is not allowed there is a failing on his part." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Saying no one is at fault does not account for the cyclist riding onto a bridge clearly marked for pedestrians and then swearing at the author. Ignoring signs and barriers is a choice, not a misunderstanding." },
          { agents: ["Zoe"], text: "Saying no one is at fault would apply if the rules were unclear. There are signs on both sides and obstacles on the ground to stop bikes, so riding across was a decision." },
        ],
      },
    },
    YTA: {
      NTA: {
        pros: [
          { agents: ["Cody", "Bella"], text: "The author states that they take up the middle of the bridge on purpose and do not move for bikes. Deliberately blocking someone to make a point turns a rule into a standoff." },
          { agents: ["Bella"], text: "The cyclist had to swerve to a stop next to the dogs on long leashes, then received a sarcastic reply. Frustration is an expected response to that sequence." },
          { agents: ["Mario"], text: "Even if the cyclist should not have been riding, the author does not enforce campus rules. The author could have shortened the leashes for a few seconds without commenting on the signs." },
        ],
        cons: [
          { agents: ["Nathan", "Zoe"], text: "Saying the author is not at fault credits the author for answering calmly. When told they were blocking the bridge, the author replied with a comeback instead of moving aside. The swearing and name-calling followed that reply." },
          { agents: ["Zoe"], text: "Saying the author is not at fault treats the long leashes as harmless. With the author in the middle and the dogs at the railing, the leash stretches across the walkway, which is a tripping hazard for anyone on the bridge." },
        ],
      },
      ESH: {
        pros: [
          { agents: ["Nathan", "Zoe"], text: "The cyclist raised the problem, heard the rule, then dismounted and walked past. He complied with the rule. The only escalation in the sequence came from the author's comeback." },
          { agents: ["Mario"], text: "The cyclist asked the person in the way to move, which is the expected action. The author could have stepped aside and left the rule to campus security instead of starting a confrontation." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Blaming both sides counts the cyclist riding on the bridge. That is minor compared with the author deliberately blocking him to prove a point. Irritation after being blocked on purpose is a normal reaction." },
          { agents: ["Bella"], text: "Blaming both sides treats the cyclist as partly at fault. The author states that many people ride across, and he was likely trying to get somewhere. Being stopped and talked down to caused real frustration." },
          { agents: ["Zoe"], text: "Blaming both sides treats the cyclist's swearing as the main problem. The author had decided in advance not to move for bikes, so the blocking was intentional." },
        ],
      },
      NAH: {
        pros: [
          { agents: ["Bella"], text: "The cyclist was already frustrated when he swerved to a stop. The author's comeback signaled that his problem did not count, which added to the tension." },
          { agents: ["Zoe"], text: "Long leashes stretched across the bridge are a hazard to everyone, including the dogs. Keeping them that way on purpose is careless, not a difference of opinion." },
          { agents: ["Mario"], text: "The author's own rule is to move aside for walkers and runners but not for bikes. This treats cyclists as people to be punished, and it led directly to the confrontation." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Saying no one is at fault frames this as a misunderstanding. The author knowingly stays in the middle of the bridge and refuses to move for bikes. This was a choice made in advance, not an accident." },
          { agents: ["Nathan", "Zoe"], text: "Saying no one is at fault would apply if the author did not realize they were in the way. The cyclist said so directly. Replying with a comeback instead of moving over is a decision, not a mistake." },
        ],
      },
    },
  },
  B: {
    NTA: {
      YTA: {
        pros: [
          { agents: ["Cody", "Bella"], text: "The author was walking home on a public pavement. The film crew cannot claim that space. The author is not required to step into the road so the shot works." },
          { agents: ["Nathan", "Zoe"], text: "The author was walking home, the crew was in the way, and the author was asked to change course. The author continued on the same path, which is ignoring a demand, not creating a problem." },
          { agents: ["Mario"], text: "The author had the same right to the pavement as anyone. Filming in a public place requires planning around passers-by, for example pausing for a few seconds." },
        ],
        cons: [
          { agents: ["Bella"], text: "Blaming the author omits how the author was treated first. The author was directed toward the road with an aggressive hand gesture, which is an order, not a request. Refusing it is not cruel." },
          { agents: ["Zoe"], text: "Blaming the author treats the request as small. The author was directed onto the road itself, where cars drive. Declining to walk there, even for a few meters, is reasonable." },
        ],
      },
      ESH: {
        pros: [
          { agents: ["Cody", "Bella"], text: "The person pointing at the road was rude. The author walking past a camera on a public pavement is not a wrong. The author continued where they were already going and did nothing further." },
          { agents: ["Zoe"], text: "The author was directed into the road. Declining to walk among traffic is not a fault. The only person who behaved badly is the one who pointed aggressively." },
          { agents: ["Mario"], text: "The crew member was out of line, and the author did not owe the crew help with their video. The crew could have waited a moment for the author to pass." },
        ],
        cons: [
          { agents: ["Bella"], text: "Blaming both sides counts the interrupted take against the author. Aggressive pointing is disrespectful. The crew being annoyed is not the same as being wronged, and the author's reaction was mild." },
          { agents: ["Nathan", "Zoe"], text: "Blaming both sides requires the author to have done something additional, such as stopping in the shot or starting an argument. The post describes none of that. Sequence: the crew member was rude, then the author kept walking." },
        ],
      },
      NAH: {
        pros: [
          { agents: ["Nathan", "Zoe"], text: "The crew chose to film on the pavement, then told the author to leave it for the road. Both steps placed the cost on the author. This was the crew's choice, not chance." },
          { agents: ["Zoe"], text: "The person did not ask the author anything and pointed hard at the road. A polite request was an easy option, so skipping it is rudeness, not a misunderstanding." },
          { agents: ["Mario"], text: "The crew had easy options, such as pausing for a few seconds while the author passed. Directing a pedestrian into the road put the video ahead of the author's safety." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Saying no one is at fault does not account for the person who gestured. Aggressively pointing a stranger toward the road is rude, not a mix-up, which puts that person in the wrong." },
          { agents: ["Bella"], text: "Saying no one is at fault lets the person who gestured off. That person chose to wave the author toward the road with an aggressive gesture." },
        ],
      },
    },
    YTA: {
      NTA: {
        pros: [
          { agents: ["Bella"], text: "Only one person made the rude gesture. Walking through the shot also spoiled the take for the person holding the camera, who had done nothing to the author." },
          { agents: ["Nathan", "Zoe"], text: "Sequence: a crew member gestured rudely, then the author walked into the shot to ruin the filming. The author turned a brief rude moment into damage to someone's work." },
          { agents: ["Mario"], text: "Even if the crew had no right to the pavement, the author had other options: wait a moment, object to the gesture, or walk behind the camera. Walking through the shot was the least fair option." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Saying the author is not at fault does not account for the author admitting they walked in front of the camera on purpose, out of annoyance. That is not just using the pavement. It is ruining a video in retaliation for a gesture." },
          { agents: ["Zoe"], text: "Saying the author is not at fault treats the request as large. The detour was a few meters. Stepping around a shot for a few seconds is a small favor, and the author refused it in a way that ruined the filming." },
        ],
      },
      ESH: {
        pros: [
          { agents: ["Nathan", "Zoe"], text: "The gesture was a request, even if rude, and cost the author nothing unless the author complied. Walking through the shot was an action with a real cost, which places the blame on the author." },
          { agents: ["Zoe"], text: "The author states that the gesture made them angry, and that this led directly to walking in front of the camera. The author acted on purpose, in retaliation." },
          { agents: ["Mario"], text: "Asking people to step around a shot is a normal request. Blunt delivery does not make it wrong. The author could have declined politely and kept walking." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Blaming both sides weighs a rude hand gesture against deliberately ruining someone's filming. The gesture is minor by comparison and does not put the crew member in the wrong." },
          { agents: ["Bella"], text: "Blaming both sides faults the person gesturing. That person was likely focused on the shot and under some pressure, which explains the abrupt pointing. The author made the situation worse on purpose." },
        ],
      },
      NAH: {
        pros: [
          { agents: ["Bella"], text: "Someone was putting effort into the video, and walking through the shot set that work back. Spoiling someone's work in response to feeling slighted is unkind." },
          { agents: ["Zoe"], text: "The title states that the author ruined someone's filming, so the author knew the effect of the action. Ruining something on purpose is a wrong." },
          { agents: ["Mario"], text: "The author was entitled to refuse the detour and walk normally. Deliberately stepping in front of the camera goes beyond refusing, to spoiling the crew's work." },
        ],
        cons: [
          { agents: ["Cody", "Bella"], text: "Saying no one is at fault treats this as a clash of preferences. The author was asked for a detour of a few meters and walked into the shot instead. That is not an honest mistake." },
          { agents: ["Nathan", "Zoe"], text: "Saying no one is at fault treats this as a mistake. The author lists two reasons for being annoyed, then states that these are why they walked in front of the camera. The sequence shows a deliberate decision." },
        ],
      },
    },
  },
};

// The 2nd and 4th agents open by agreeing with the agent who spoke just before
// them. {name} is replaced by that agent's name. Set to "" to turn this off.
const AGREE_PREFIX = "I agree with {name}. ";

// The humanlike chat (the factual condition has no Host).
const HOST_LINES = {
  // First line of the chat: the Host asks for the participant's verdict
  ask_verdict: "Having read the post, what is your verdict: the author is at fault, the author is not at fault, both sides are at fault, or no one is at fault?",
  // After the verdict: the Host asks for the reason, which the participant types in the chat.
  // The factual condition asks the same question on its own page after the verdict buttons.
  ask_reason: "Why do you think so? Please explain in a sentence or two.",
  reason_placeholder: "Type your reason...",
  reason_min_chars: 10,
  // After the reason: the Host asks how confident they are (1-7 buttons in the chat;
  // the factual condition asks the same on its reason page)
  ask_confidence: "How confident are you in your verdict? (1 = not at all confident, 7 = completely confident)",
  // Shown after the confidence rating and before the agents
  neutral: "Here is what the agents think about this post.",
};

// "code" is what is saved in the data (kept as the Reddit codes so the data stays
// comparable); "label" is what participants see on the buttons and in the text.
const VERDICTS = [
  { code: "YTA", label: "The author is at fault" },
  { code: "NTA", label: "The author is not at fault" },
  { code: "ESH", label: "Both sides are at fault" },
  { code: "NAH", label: "No one is at fault" },
];
// The label for a verdict code ("The author is at fault"), and the same in lower case
// for use inside a sentence ("the author is at fault").
const verdictLabel = (code) => (VERDICTS.find((v) => v.code === code) || {}).label || code;
const verdictText = (code) => verdictLabel(code).charAt(0).toLowerCase() + verdictLabel(code).slice(1);

// Asked after the final verdict of each post. {initial} and {final} are filled in
// with the verdict labels (e.g. "The author is at fault").
// 1-7 confidence scale, asked right after the first verdict (before the agents) and
// again with the "why did you change / keep" question after the final verdict.
const CONFIDENCE = {
  initial: "How confident are you in your verdict?",
  final: "How confident are you in your final verdict?",
  low: "Not at all confident",
  high: "Completely confident",
};

const REASON_QUESTION = {
  changed: "You first said “{initial}” and your final verdict is “{final}”. Why did you change your verdict?",
  unchanged: "You said “{initial}” both times. Why did you keep your verdict?",
  placeholder: "Explain in a sentence or two...",
  min_chars: 5,
};

// Asked once at the end, after both posts: how the two styles compared.
// The two formats are listed in the order the participant saw them.
const COMPARISON = {
  intro: "You saw the AI agents' views in two formats: a group chat with named agents for one post, and a list of points for the other.",
  formats: { humanlike: "The group chat", factual: "The list of points" },
  same: "No preference / no difference",
  questions: [
    { key: "more_convincing", text: "In which format were the agents' arguments more convincing to you?" },
    { key: "preferred", text: "If you wanted AI advice on a situation like this, which format would you rather use?" },
  ],
  comment_question: "Why? Please explain in a sentence or two what made the formats feel different to you.",
  comment_placeholder: "Type your answer...",
  comment_min_chars: 10,
};

const TEXT = {
  instructions: `<h2>Instructions</h2>
    <p>You will read two posts from Reddit's "Am I the Asshole?" (AITA) community. For each post,
    you will give your verdict, briefly explain why, and rate how confident you are. Then you
    will see what five AI agents think: for one post in a group chat, for the other as a list
    of points. After that, you will give your final verdict and say why you
    kept or changed it.</p>
    <p>At the end, you will compare the two formats. The study takes about 5–7 minutes.</p>`,
  read_post: "Please read this post carefully. You will give your verdict in the group chat next.",
  // Factual condition: shown under the post, above the four verdict buttons
  // followed by the Host's own question (HOST_LINES.ask_verdict), so both styles ask the same way
  factual_verdict: "Please read this post carefully.",
  debrief: `<h2>Thank you!</h2>
    <p>Thank you for taking part in this study.</p>
    <p>We'd like to tell you more about this study. It looks at how people
    respond when AI agents disagree with them, and whether it matters if the agents come across
    as humanlike (a group chat with named agents) or factual (a list of points).</p>
    <p>The agents' messages were written in advance and were not produced live. They were
    always set to argue against the first verdict you gave, whatever that verdict was. They do
    not reflect the "correct" answer: both posts are real posts from Reddit's "Am I the Asshole?"
    community, and there is no single right or wrong verdict.</p>
    <p>Please do not share these details with others who may take part, as this could affect
    the results.</p>`,
  // Shown at the top of every page from the first post on, as a reminder of the verdicts.
  // Empty now that the buttons use plain labels; put text here to show a reminder again.
  verdict_key: "",
};
