window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["dominos-address-fix"] = {
  slug: "dominos-address-fix",
  projectTitle: "Domino’s Address Fix",
  displayTitle: "ADDRESS FIX",
  year: "2023",
  category: "Product Design / UX Optimisation",
  tagline: "Less repetition. More confidence. A smoother ordering journey.",
  summary: "Redesigning the address experience in Domino’s India’s mobile app to reduce repetition, improve location-access clarity and make ordering more seamless.",
  status: "draft",
  publishReady: false,
  hero: {
    src: "assets/Dominos_address repeat cover.png?v=address-fix-cover-2",
    alt: "Domino’s India address-selection and location-access concepts.",
    width: 2400,
    height: 1800,
    referenceOnly: true,
  },
  metrics: [
    { value: "50%", label: "Location-access permission enablement" },
  ],
  metadata: [
    { label: "Client", value: "Domino’s India" },
    { label: "Date", value: "January 2023" },
    { label: "Industry", value: "FMCG / Food service" },
    { label: "Platform", value: "Mobile app" },
    { label: "Role", value: "UX Design Manager / Project Lead" },
    { label: "Team", value: "4 members" },
    { label: "Duration", value: "4 months" },
    {
      label: "Services",
      value: "Data analysis, Research, Visual design, UI/UX design, Implementation, Collaborative workflow, Continuous improvement",
    },
  ],
  sections: [
    {
      id: "vision",
      title: "The Vision",
      paragraphs: [
        "Ordering a pizza should be effortless. Customers should be able to choose where their order arrives without repeatedly entering information they have already shared. The goal was to make address management intuitive, reliable and easy to navigate, while improving the clarity of location-access requests.",
      ],
    },
    {
      id: "challenge",
      title: "The Business & User Challenge",
      paragraphs: [
        "Repeated address entry created friction during ordering, contributing to confusion, customer frustration, lower satisfaction and drop-offs.",
        "The problem extended beyond the address form itself. Unclear information, insufficient cues to help customers recall previously saved addresses, design and engineering bugs, and inaccurate GPS readings all contributed to an unreliable experience. The challenge was to reduce unnecessary duplication while allowing genuine changes to delivery locations.",
      ],
    },
    {
      id: "strategy",
      title: "My Role & Design Strategy",
      paragraphs: [
        "As UX Design Manager and project lead, I led a four-member team over four months. We approached the problem as a combination of customer behaviour, interaction design and technical reliability, rather than treating it as an isolated UI issue.",
        "Our research drew on field studies, app analytics, customer feedback, usability testing and customer-support data. The work focused on understanding where customers lost clarity, why saved addresses were not recalled or reused, and how engineering issues and GPS inaccuracies affected the ordering journey.",
        "The strategy centred on three decisions: explaining location access at the right moment, surfacing relevant saved addresses, and preserving a straightforward path to add a genuinely new address.",
      ],
    },
    {
      id: "interaction-design",
      title: "Interaction & Visual Design",
      paragraphs: [
        "The design used contextual bottom sheets, saved-address cards, clear primary and secondary actions, and map-based address entry. These familiar mobile patterns brought address decisions into the existing ordering journey without requiring customers to navigate an entirely new experience.",
      ],
    },
    {
      id: "location-access",
      title: "Making Location Access Intuitive",
      paragraphs: [
        "Instead of presenting location access as an unexplained permission request, the redesigned flow connects it to the delivery experience. Contextual messaging helps customers understand why location information is useful before deciding how to proceed.",
      ],
      media: {
        src: "assets/Dominos_flow_ imagess/Dominos_ Flow 1.png",
        alt: "Four-screen flow showing location-access prompt, ordering interface, saved-address alert and map-based address form.",
        width: 5760,
        height: 3240,
        caption: "Flow 01 — Contextual location access and address addition.",
      },
    },
    {
      id: "solutions",
      title: "Designing for Recognition, Not Recall",
      paragraphs: [
        "When a relevant saved address is available, the interface presents it as a visible choice rather than relying on the customer to remember what they previously entered. Contextual alerts and saved-address selection make reuse easier while preserving an option to add a new address.",
      ],
      media: {
        src: "assets/Dominos_flow_ imagess/Dominos_ Flow 2.png",
        alt: "Three-screen flow showing a location-access prompt, a saved-address selection screen and a contextual saved-address alert.",
        width: 5760,
        height: 3240,
        caption: "Flow 02 — Recognising and reusing saved addresses.",
      },
    },
    {
      id: "scenarios",
      title: "Designing for Real-world Location Uncertainty",
      paragraphs: [
        "GPS inaccuracies and changes in a customer’s physical location make address decisions more complex than a simple location match. The illustrated flow offers customers a choice between selecting an existing address and adding a new one, supported by a map-based address form. This gives the customer a way to correct the delivery destination without relying solely on GPS.",
      ],
      media: {
        src: "assets/Dominos_flow_ imagess/Dominos_ Flow 3.png",
        alt: "Four-screen flow showing a new-location prompt, saved addresses, ordering interface and new-address form.",
        width: 5760,
        height: 3240,
        caption: "Flow 03 — Navigating a new location and legitimate address changes.",
      },
    },
    {
      id: "patterns",
      title: "Validation & Scalable Interaction Patterns",
      paragraphs: [
        "Design validation formed part of the project. Contextual prompts, saved-address selection and confirmation actions created a consistent interaction language across the illustrated scenarios. The aim was to balance ease of reuse with flexibility for customers whose location or delivery requirements had changed.",
      ],
    },
    {
      id: "results",
      title: "The Result",
      paragraphs: [
        "Location-access permission enablement reached 50%.",
        "The redesigned flows addressed ordering friction through clearer communication, easier saved-address recognition and more flexible address selection.",
      ],
    },
    {
      id: "takeaway",
      title: "The Takeaway",
      paragraphs: [
        "This project reinforced my belief that effective UX is as much about reducing uncertainty as it is about reducing steps. What appears to be a simple interface problem can be the outcome of unclear communication, cognitive load and technical limitations working together. As a design leader, I learned the value of connecting field research, behavioural data and engineering perspectives to address the problem at its source. Sometimes the most meaningful design intervention is not adding another feature, but helping people make the right decision with information they already have.",
      ],
    },
  ],
};
