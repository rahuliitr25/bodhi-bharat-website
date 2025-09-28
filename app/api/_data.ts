export type Article = {
  id: string;
  title: string;
  description: string;
  content: string;
  publishedAt: string;
};

export type Video = {
  id: string;
  title: string;
  youtubeId?: string;
};

export type Podcast = {
  id: string;
  title: string;
  audioUrl?: string;
  platformUrl?: string;
};

export const articles: Article[] = [
  {
    id: "buddhism-and-social-justice",
    title: "Making Buddhist Thought Accessible to All",
    description:
      "Bringing the timeless wisdom of the Buddha to everyone, especially the marginalized, to inspire dignity, freedom, and transformation.",
    publishedAt: "2024-09-12",
    content: `
      Buddhism has always been a path of compassion, wisdom, and liberation from suffering. Yet, in our modern societies, many of those who could benefit most from its teachings—the marginalized, the poor, and those trapped in cycles of ignorance and despair—often remain excluded from spiritual and intellectual opportunities. 

      At Bodhi Bharat, we believe that the essence of Buddhist thought must not be confined to monasteries or academia; it must reach the very heart of society, particularly where pain and injustice are most deeply felt. The teachings of the Buddha remind us that suffering (dukkha) is a shared human experience, transcending caste, class, and status. 

      For the marginalized, these teachings provide not just personal solace but also a philosophy of dignity and empowerment. By emphasizing equality, mindfulness, and compassion, Buddhism offers tools to break cycles of oppression and internalized despair.

      Our mission is to create spaces where knowledge, meditation, and dialogue are accessible to everyone—whether through community outreach, workshops, or digital resources. The goal is not only to help individuals find inner peace but also to inspire collective transformation.

      When the light of dharma reaches those at the margins, it ignites hope and nurtures resilience. By making Buddhist thought accessible to all, we move closer to building a society rooted in wisdom, compassion, and justice—a society where no one is left behind in the pursuit of truth and liberation.
      `,
  },

  {
    id: "four-noble-truths",
    title: "The Four Noble Truths in Modern Context",
    description:
      "An exploration of ancient Buddhist wisdom applied to contemporary challenges.",
    publishedAt: "2024-10-05",
    content: `
      Over 2,500 years ago, the Buddha articulated the Four Noble Truths, a timeless framework for understanding and overcoming suffering. In today’s fast-paced, hyperconnected world, these truths resonate more deeply than ever.

      The First Noble Truth teaches that life involves suffering (dukkha). In modern terms, this suffering is not only physical pain but also stress, anxiety, alienation, and ecological crises. Despite material advancement, humanity continues to grapple with dissatisfaction.

      The Second Noble Truth identifies craving and ignorance as the root causes of suffering. Today, unchecked consumerism, attachment to digital identities, and blind pursuit of success mirror the very cravings that entrap us. Ignorance of our interdependence with nature and society only deepens the crisis.

      The Third Noble Truth assures us that liberation is possible. Freedom from suffering does not demand withdrawal from life, but a transformation in how we relate to ourselves, others, and the world. Mindfulness, compassion, and ethical living offer pathways to inner peace and sustainable coexistence.

      The Fourth Noble Truth, the Eightfold Path, becomes our guide in this age of complexity. Right livelihood can inspire ethical careers, right speech can reshape online discourse, and right mindfulness can anchor us amidst digital overload.

      Thus, the Four Noble Truths are not abstract doctrines of the past but living principles for the present. They remind us that by addressing suffering with wisdom and compassion, we can heal ourselves, our societies, and our planet.`,
  },
];

export const videos: Video[] = [];

export const podcasts: Podcast[] = [];
