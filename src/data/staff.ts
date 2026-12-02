// Team members shown on /staff/. Bios are from the WordPress staff page.
// To add someone: put a portrait in public/images/staff/ and add an entry below.
export type Person = { name: string; role: string; photo: string; email?: string; phone?: string; bio: string[] };

export const staff: Person[] = [
  {
    name: 'Oscar Armendariz',
    role: 'Property Management Department Head',
    photo: '/images/staff/oscar-armendariz.webp',
    email: 'oscara@cblubbock.com',
    phone: '806-784-3290',
    bio: [
      'Oscar Armendariz leads single-family and multifamily property management operations at Coldwell Banker Residential Property Management. Entering his 23rd year with the company, he brings experience in residential sales, rental property operations, and team leadership. Oscar began his real estate career in 2003 and expanded into property management in 2006. With his broker’s support, he helped establish the company’s property management division in 2012 and transitioned to full-time property management operations by 2015.',
      'Oscar’s approach centers on practical solutions, clear communication, and helping property owners understand the decisions that affect their investments. His experience spans the daily challenges of managing rental homes and apartment communities, as well as developing the people, processes, and systems that support consistent service.',
      'Active in the industry, Oscar currently serves on the Lubbock Apartment Association Board of Directors and the Texas REALTORS® Leasing and Property Management Committee. He has previously served on the Lubbock Association of REALTORS® Board of Directors, along with its MLS committees and Property Managers Committee. A member of the National Association of Residential Property Managers (NARPM®), Oscar is the principal founder of the Lubbock NARPM Networking Group, which brings local property management professionals together to exchange ideas, share experience, and strengthen industry connections.',
      'Outside of work, Oscar enjoys spending time with his wife, Lita, a teacher at Hutchinson Middle School, and their daughter. The family shares a love of Texas Tech football and trips through the Texas Hill Country in search of great barbecue.',
    ],
  },
  {
    name: 'Stephanie Allison',
    role: 'Business Development Manager',
    photo: '/images/staff/stephanie-allison.webp',
    email: 'sallison@cblubbock.com',
    phone: '806-784-3278',
    bio: [
      'Stephanie Allison serves as Business Development Executive for Coldwell Banker’s Property Management team, bringing more than 30 years of experience in real estate, sales, marketing, and business operations. A Lubbock REALTOR® since 2005, she combines strong community relationships with firsthand multifamily management experience to help property owners reach their investment goals.',
      'Stephanie connects owners with Coldwell Banker’s management services and helps grow the company’s portfolio. She understands the challenges owners face and believes trust, communication, and personal service are the foundation of lasting partnerships.',
      'Outside of work, Stephanie’s greatest joy is her son, Zachary, 21, who serves as Live Video Director at Church on the Rock. She treasures watching him develop his talents and pursue his passions. With deep roots in Lubbock, Stephanie is committed to serving others and making a positive impact in the community she calls home.',
    ],
  },
  {
    name: 'Monee Beecham',
    role: 'Bookkeeper',
    photo: '/images/staff/monee-beecham.webp',
    email: 'mbeecham@cblubbock.com',
    phone: '806-784-3231',
    bio: [
      'Monee Beecham is the cornerstone of Coldwell Banker’s property management division, serving as the esteemed bookkeeper for over ten years. Her role is critical, encompassing a broad range of financial duties, from meticulous daily bookkeeping to managing utility bills and invoices, preparing detailed monthly statements, and compiling essential end-of-year reports.',
      'Monee’s reliability and precision have made her an indispensable asset to our office, earning her the affectionate title of everyone’s favorite. Beyond her indispensable contributions, Monee is deeply devoted to her family and enjoys precious time with her husband, two daughters, and grandson.',
    ],
  },
  {
    name: 'Haley Box',
    role: 'Property Management Executive',
    photo: '/images/staff/haley-box.webp',
    email: 'hbox@cblubbock.com',
    phone: '806-784-3375',
    bio: [
      'Haley Box serves as the Property Management Executive for Single Family Homes at Coldwell Banker Rick Canup Realtors. A REALTOR® since 2019, she brings around 10 years of industry experience and five years with the company.',
      'Haley works closely with property owners to protect their investments, navigate repairs, and keep their homes moving toward their leasing goals. Her approach is practical and personable, with a focus on clear communication and finding solutions.',
      'As a mom of four, Haley is well-practiced in juggling priorities, solving problems, and expecting the unexpected. Those skills come in handy in property management! Her faith and family are at the heart of her life. Outside the office, she enjoys spending time with her family, backpacking, running, and a good meal, because keeping up with four kids requires both endurance and snacks.',
    ],
  },
  {
    name: 'Amy Gonzales',
    role: 'Property Management Executive',
    photo: '/images/staff/amy-gonzales.webp',
    email: 'agonzales@cblubbock.com',
    phone: '806-784-3226',
    bio: [
      'Amy Gonzales serves as a Property Management Executive for Single-Family Homes at Coldwell Banker Residential Property Management. She works closely with property owners, guiding them through the onboarding process and serving as a primary point of contact. Through clear communication, attention to detail, and proactive support, Amy is committed to keeping owners informed and helping their investments perform at their best.',
      'Since joining Coldwell Banker in 2025, Amy has continued to grow her knowledge and experience in property management. Originally from Sundown, Texas, she brings a strong West Texas work ethic and a small-town approach to building relationships. She believes in dependable follow-through, honest communication, and treating every owner’s investment with the same care and attention she would give her own.',
      'Outside of work, Amy enjoys spending quality time with her family, especially when it means getting outdoors and enjoying the simple things in life. Whether it’s a cool fall morning with a cup of coffee or watching the sunset, she appreciates the little moments that make life special. Her love for family, the outdoors, and her West Texas roots are an important part of who she is.',
    ],
  },
  {
    name: 'Monique Carabajal',
    role: 'Property Management Executive (Multifamily)',
    photo: '/images/staff/monique-carabajal.webp',
    email: 'mcarabajal@cblubbock.com',
    phone: '806-784-3322',
    bio: [
      'With over 30 years of experience in the real estate industry, Monique Carabajal brings a wealth of knowledge and expertise across commercial and residential real estate, investments, and property management to her role as Property Management Executive with Coldwell Banker’s Multifamily Team.',
      'Throughout her career, Monique has developed a well-rounded understanding of the industry and a genuine appreciation for the people and relationships that make it successful. She takes pride in building lasting connections, supporting onsite management teams, and ensuring the communities she oversees operate successfully. Her hands-on approach, attention to detail, and dedication to exceptional service are the foundation of her work.',
      'Outside of real estate, Monique’s greatest joy is spending time with her family. She loves cooking for family and friends, bringing everyone together around the table, and creating memories with those she loves most.',
    ],
  },
  {
    name: 'Anthony Lowder',
    role: 'Property Manager',
    photo: '/images/staff/anthony-lowder.webp',
    email: 'alowder@cblubbock.com',
    phone: '806-784-3228',
    bio: [
      'Anthony Lowder serves as a Property Manager for Coldwell Banker Residential Property Management, focusing on single-family homes. He coordinates move-ins, move-outs, and turnovers, drawing on hands-on experience in repairs, maintenance, and rental preparation to help homes get ready for their next residents. Friendly and approachable, Anthony values clear communication and being available when owners and residents have questions or need assistance.',
      'Anthony also has a passion for integrating new technologies, including artificial intelligence, to improve efficiency in his work and across the company. He enjoys exploring practical tools and helping coworkers put them to use. Outside of work, Anthony enjoys riding motorcycles, staying active at the gym, and caring for his pet turtle.',
    ],
  },
  {
    name: 'Julie Houchin',
    role: 'Property Manager',
    photo: '/images/staff/julie-houchin.webp',
    email: 'jhouchin@cblubbock.com',
    phone: '806-784-3277',
    bio: [
      'Julie is a Property Manager specializing in single-family homes, where she expertly navigates tenant relations and oversees the move-out and make-ready processes to ensure properties are market-ready with efficiency.',
      'Julie’s talents extend far beyond her professional life. In her leisure time, she delights in engaging movie critiques with her daughter, embarking on thrift shopping adventures with her son, and immersing herself in the creative worlds of quilting, sewing, tie-dyeing, and a broad spectrum of crafts.',
      'A lifelong Lubbock resident, Julie deeply appreciates the local art scene, which she passionately explores and supports.',
    ],
  },
  {
    name: 'Allie Johnson',
    role: 'Multifamily Property Manager',
    photo: '/images/staff/allie-johnson.webp',
    email: 'ajohnson@cblubbock.com',
    phone: '806-784-3295',
    bio: [
      'Allie Johnson serves as the Multifamily Property Manager at Coldwell Banker Residential Property Management, bringing more than a decade of property management experience and over five years with the company. Her background includes leasing, marketing, resident relations, and daily property operations, with an approach built on clear communication, practical problem-solving, and lasting relationships.',
      'Having called Lubbock home for 15 years, Allie combines local knowledge with firsthand experience managing the needs of apartment communities. She understands that effective management means caring for both an owner’s investment and the people who call it home. Whether helping a resident find the right apartment or working through an operational challenge, she brings a thoughtful, approachable style to her work.',
      'Outside the office, Allie enjoys spending time with her son and friends, making time for the people who matter most to her.',
    ],
  },
  {
    name: 'Andrea Fierro-Miranda',
    role: 'Office Coordinator',
    photo: '/images/staff/andrea-fierro-miranda.webp',
    email: 'andreafm@cblubbock.com',
    phone: '806-784-3371',
    bio: [
      'Andrea Fierro-Miranda serves as the Office Coordinator at Coldwell Banker Residential Property Management, where she processes rental applications and guides prospective residents through approvals. Her organization and attention to detail help keep applications moving efficiently, with a focus on fairness, accuracy, and clear communication. Bilingual in English and Spanish, Andrea helps applicants feel comfortable and informed along the way.',
      'Andrea also proudly serves in the U.S. Navy Reserve, and our team is proud to support her commitment to serving our country. Outside the office, she enjoys spending time at the gym and brings that same discipline and energy to her work. Known for her warm, welcoming personality, Andrea takes pride in supporting her teammates and making each interaction with the office a positive one.',
    ],
  },
  {
    name: 'Maricruz Martinez',
    role: 'Property Associate',
    photo: '/images/staff/maricruz-martinez.webp',
    email: 'mmartinez@cblubbock.com',
    phone: '806-784-3266',
    bio: [
      'Maricruz stands out as a Property Associate, where her confidence and positivity shine through every aspect of her work. Renowned for her dedication to resolving service requests, meticulous approach to lease renewals, and exceptional tenant communication, she sets a high standard of professionalism.',
      'Beyond her infectious laughter and upbeat demeanor, Maricruz is deeply committed to her role, offering a warm, personalized experience to ensure tenants always feel acknowledged and valued. Her unique blend of humor and professional dedication enhances the office atmosphere and serves as a testament to the synergy of passion and excellence in the workplace.',
      'Outside of work, Maricruz treasures spending Sundays with her family, basking in the sun, and indulging in arts and crafts. She’s also known for her adventurous spirit, often spotted making a splash as she masters the art of paddleboarding during the summer.',
    ],
  },
  {
    name: 'Bryan Goldston',
    role: 'Leasing Agent',
    photo: '/images/staff/bryan-goldston.webp',
    email: 'bryan@cblubbock.com',
    phone: '806-784-3225',
    bio: [
      'Bryan Goldston is a dynamic Leasing Agent at Coldwell Banker Residential Property Management, where he excels in showcasing properties to prospective tenants and facilitating a seamless move-in experience.',
      'A Lubbock native, Bryan’s deep roots in the area and extensive local knowledge, developed over 22 years, enrich his interactions and connections within the community. Celebrating 10 years with Coldwell Banker, his commitment to excellence and deep understanding of the local real estate landscape have made him a valuable asset to the team.',
      'Outside of work, Bryan is an avid outdoorsman, finding solace and excitement in fishing and hunting. He is also a passionate supporter of Red Raider sports, enthusiastically following his favorite teams. Bryan’s professional expertise and interests reflect a well-rounded individual dedicated to his career, community, and personal pursuits.',
    ],
  },
];
