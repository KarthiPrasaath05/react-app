const DI = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
const LB = '/icons'; // lobe-icons (local)

export const skillCategories = [
  {
    id: 'ai-genai',
    label: 'AI / GenAI',
    skills: [
      { name: 'OpenAI', icon: `${LB}/lobe-openai.png`, lobe: true },
      { name: 'Claude', icon: `${LB}/lobe-claude-color.png`, lobe: true },
      { name: 'Gemini ADK', icon: `${LB}/lobe-gemini-color.png`, lobe: true },
      { name: 'Mistral', icon: `${LB}/lobe-mistral-color.png`, lobe: true },
      { name: 'Ollama', icon: `${LB}/lobe-ollama.png`, lobe: true },
      { name: 'LangChain', icon: `${LB}/lobe-langchain-color.png`, lobe: true },
      { name: 'MCP', icon: `${LB}/lobe-mcp.png`, lobe: true },
      { name: 'Groq', icon: `${LB}/lobe-groq.png`, lobe: true },
      { name: 'RAG', icon: `${LB}/rag.svg` },
      { name: 'FAISS', icon: `${LB}/faiss.svg` },
      { name: 'LM Studio', icon: `${LB}/lmstudio.svg` },
    ],
  },
  {
    id: 'voice-ai',
    label: 'Voice AI',
    skills: [
      { name: 'LiveKit', icon: `${LB}/lobe-livekit-color.png`, lobe: true },
      { name: 'WebRTC', icon: `${LB}/webrtc.svg` },
      { name: 'SIP', icon: `${LB}/sip.svg` },
      { name: 'Sarvam AI', icon: `${LB}/sarvam.svg` },
      { name: 'Deepgram', icon: `${LB}/deepgram.svg` },
      { name: 'Plivo', icon: `${LB}/plivo.svg` },
      { name: 'ElevenLabs', icon: `${LB}/lobe-elevenlabs.png`, lobe: true },
    ],
  },
  {
    id: 'backend',
    label: 'Languages & Backend',
    skills: [
      { name: 'Java', icon: `${DI}/java/java-original.svg` },
      { name: 'Python', icon: `${DI}/python/python-original.svg` },
      { name: 'Spring Boot', icon: `${DI}/spring/spring-original.svg` },
      { name: 'FastAPI', icon: `${DI}/fastapi/fastapi-original.svg` },
      { name: 'GraphQL', icon: `${DI}/graphql/graphql-plain.svg` },
      { name: 'gRPC', icon: `${DI}/grpc/grpc-original.svg` },
      { name: 'Hibernate', icon: `${DI}/hibernate/hibernate-original.svg` },
      { name: 'Maven', icon: `${DI}/maven/maven-original.svg` },
      { name: 'Node.js', icon: `${DI}/nodejs/nodejs-original.svg` },
      { name: 'Express', icon: `${DI}/express/express-original.svg` },
    ],
  },
  {
    id: 'data',
    label: 'Data & Messaging',
    skills: [
      { name: 'MySQL', icon: `${DI}/mysql/mysql-original.svg` },
      { name: 'PostgreSQL', icon: `${DI}/postgresql/postgresql-original.svg` },
      { name: 'MongoDB', icon: `${DI}/mongodb/mongodb-original.svg` },
      { name: 'Redis', icon: `${DI}/redis/redis-original.svg` },
      { name: 'Elasticsearch', icon: `${DI}/elasticsearch/elasticsearch-original.svg` },
      { name: 'Kafka', icon: `${DI}/apachekafka/apachekafka-original.svg` },
      { name: 'Qdrant', icon: `${LB}/qdrant.svg` },
      { name: 'ClickHouse', icon: `${LB}/clickhouse.svg` },
      { name: 'MinIO', icon: `${LB}/minio.svg` },
    ],
  },
  {
    id: 'devops',
    label: 'Cloud & DevOps',
    skills: [
      { name: 'Docker', icon: `${DI}/docker/docker-original.svg` },
      { name: 'Kubernetes', icon: `${DI}/kubernetes/kubernetes-original.svg` },
      { name: 'AWS', icon: `${DI}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
      { name: 'Git', icon: `${DI}/git/git-original.svg` },
      { name: 'GitHub', icon: `${DI}/github/github-original.svg` },
      { name: 'Bitbucket', icon: `${DI}/bitbucket/bitbucket-original.svg` },
      { name: 'Grafana', icon: `${DI}/grafana/grafana-original.svg` },
      { name: 'Nginx', icon: `${DI}/nginx/nginx-original.svg` },
      { name: 'Linux', icon: `${DI}/linux/linux-original.svg` },
      { name: 'Bash', icon: `${DI}/bash/bash-original.svg` },
      { name: 'Jira', icon: `${DI}/jira/jira-original.svg` },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React', icon: `${DI}/react/react-original.svg` },
      { name: 'Next.js', icon: `${DI}/nextjs/nextjs-original.svg` },
      { name: 'TypeScript', icon: `${DI}/typescript/typescript-original.svg` },
      { name: 'JavaScript', icon: `${DI}/javascript/javascript-original.svg` },
      { name: 'Tailwind', icon: `${DI}/tailwindcss/tailwindcss-original.svg` },
      { name: 'Vite', icon: `${DI}/vitejs/vitejs-original.svg` },
      { name: 'HTML5', icon: `${DI}/html5/html5-original.svg` },
      { name: 'CSS3', icon: `${DI}/css3/css3-original.svg` },
    ],
  },
];

export const certifications = [
  'Machine Learning Specialization — DeepLearning.AI (Coursera)',
  'Generative AI: Prompt Engineering Basics — IBM (Coursera)',
];
