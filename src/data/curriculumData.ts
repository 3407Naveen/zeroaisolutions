import { BookOpen, Code, Cpu, Database, Globe, Layers, Server, Shield, Terminal, Zap } from 'lucide-react';

export interface Module {
    monthRange: string;
    title: string;
    description: string;
}

export interface YearData {
    id: number;
    yearTitle: string;
    hero: {
        headline: string;
        subtitle: string;
        image: string;
    };
    overview: {
        text: string;
    };
    modules: Module[];
    skills: string[];
    handsOn: {
        title: string;
        items: string[];
    }[];
    career: {
        roles: string[];
        readiness: string;
    };
}

export const curriculumData: YearData[] = [
    {
        id: 1,
        yearTitle: 'Year 1: Foundation',
        hero: {
            headline: 'Build Your AI Foundation',
            subtitle: 'Master the core languages and mathematical principles that drive artificial intelligence.',
            image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        },
        overview: {
            text: "In your first year, you will transition from a coding novice to a proficient programmer capable of handling complex algorithms. You will dive deep into Python, the lingua franca of AI, and master the essential mathematics—Linear Algebra, Calculus, and Statistics—that form the backbone of every machine learning model. By the end of this year, you won't just write code; you'll understand the logic behind intelligent systems."
        },
        modules: [
            { monthRange: 'Month 1-4', title: 'Python Programming', description: 'Syntax, Data Structures, OOP, and Libraries (NumPy, Pandas)' },
            { monthRange: 'Month 5-7', title: 'Math for AI', description: 'Linear Algebra, Calculus, Probability & Statistics' },
            { monthRange: 'Month 8-10', title: 'DSA & Git', description: 'Algorithms, Data Structures, Version Control' },
            { monthRange: 'Month 11-12', title: 'AI Basics', description: 'History of AI, Search Algorithms, Logic & Agents' }
        ],
        skills: ['Python', 'NumPy & Pandas', 'Linear Algebra', 'Calculus', 'Git/GitHub', 'Problem Solving', 'Data Structures'],
        handsOn: [
            { title: 'Mini Projects', items: ['Calculator App', 'Data Analysis Report', 'Simple Chatbot'] },
            { title: 'Assignments', items: ['Solve 50+ LeetCode problems', 'Analyze a real-world dataset'] }
        ],
        career: {
            roles: ['Junior Python Developer', 'Data Analyst Intern'],
            readiness: 'Internship Ready'
        }
    },
    {
        id: 2,
        yearTitle: 'Year 2: Machine Learning',
        hero: {
            headline: 'The Art of Prediction',
            subtitle: 'Unlock the power of data. Teach machines to learn from the past to predict the future.',
            image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        },
        overview: {
            text: "Year 2 is where the magic involves. You will shift focus to Machine Learning, exploring how algorithms analyze data to find patterns. From predicting housing prices to classifying emails, you will build and tune models using Scikit-Learn. You will understand the crucial difference between supervised and unsupervised learning and learn how to rigorous evaluate your models to ensure they work in the real world."
        },
        modules: [
            { monthRange: 'Month 13-15', title: 'Data Science', description: 'Exploratory Data Analysis, Visualization (Matplotlib, Seaborn)' },
            { monthRange: 'Month 16-18', title: 'Supervised ML', description: 'Regression, Classification, Decision Trees, SVM' },
            { monthRange: 'Month 19-20', title: 'Unsupervised ML', description: 'Clustering (K-Means), Dimensionality Reduction (PCA)' },
            { monthRange: 'Month 21-22', title: 'Model Evaluation', description: 'Cross-validation, Hyperparameter Tuning, Metrics' },
            { monthRange: 'Month 23-24', title: 'ML Projects', description: 'End-to-end Machine Learning Pipeline implementation' }
        ],
        skills: ['Scikit-Learn', 'Data Visualization', 'Feature Engineering', 'Model Tuning', 'Statistical Modeling', 'Jupyter Notebooks'],
        handsOn: [
            { title: 'Projects', items: ['House Price Predictor', 'Customer Segmentation System', 'Spam Classifier'] },
            { title: 'Case Study', items: ['Titanic Survival Prediction', 'Iris Flower Classification'] }
        ],
        career: {
            roles: ['Junior ML Engineer', 'Data Scientist', 'AI Intern'],
            readiness: 'Job Ready (Junior)'
        }
    },
    {
        id: 3,
        yearTitle: 'Year 3: Deep Learning',
        hero: {
            headline: 'Mimicking the Human Brain',
            subtitle: 'Dive into Neural Networks, Computer Vision, and NLP to solve complex perceptual problems.',
            image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        },
        overview: {
            text: "Things get deep in Year 3. You will master Deep Learning, the technology behind self-driving cars and voice assistants. You'll build Neural Networks from scratch, use CNNs for image recognition, and RNNs/LSTMs for sequential data. By the end of this year, you will be proficient in modern frameworks like TensorFlow or PyTorch and capable of building systems that can 'see' and 'read'."
        },
        modules: [
            { monthRange: 'Month 25-26', title: 'Neural Networks', description: 'Perceptrons, Backpropagation, Activation Functions' },
            { monthRange: 'Month 27-29', title: 'CNN - Vision', description: 'Convolutions, Pooling, Transfer Learning (ResNet, VGG)' },
            { monthRange: 'Month 30-31', title: 'RNN & LSTM', description: 'Sequence Modeling, Time Series Analysis' },
            { monthRange: 'Month 32-34', title: 'NLP Fundamentals', description: 'Tokenization, Embeddings (Word2Vec), Sentiment Analysis' },
            { monthRange: 'Month 35-36', title: 'DL Projects', description: 'Building and deploying deep learning models' }
        ],
        skills: ['TensorFlow/PyTorch', 'Computer Vision', 'NLP', 'Neural Architecture Design', 'GPU Computing', 'Model Deployment'],
        handsOn: [
            { title: 'Projects', items: ['Face Mask Detector', 'Stock Price Predictor', 'Sentiment Analysis App'] },
            { title: 'Labs', items: ['Building a custom CNN', 'Fine-tuning a pre-trained model'] }
        ],
        career: {
            roles: ['Deep Learning Engineer', 'Computer Vision Engineer', 'NLP Engineer'],
            readiness: 'Advanced Roles'
        }
    },
    {
        id: 4,
        yearTitle: 'Year 4: Advanced & Industry AI',
        hero: {
            headline: 'Shaping the Future',
            subtitle: 'Master Generative AI, LLMs, and MLOps. Build scalable AI products for the real world.',
            image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        },
        overview: {
            text: "The final year bridges the gap between study and industry leadership. You will work with the cutting edge: Transformers, Large Language Models (LLMs), and Generative AI. You will also learn the 'Ops' side—deploying, scaling, and monitoring models in the cloud (MLOps). With a focus on AI Ethics and a final Capstone project, you will graduate not just as an engineer, but as an innovator ready to launch a startup or lead a corporate AI team."
        },
        modules: [
            { monthRange: 'Month 37-39', title: 'Transformers & LLMs', description: 'Attention Mechanism, BERT, GPT, Hugging Face' },
            { monthRange: 'Month 40-41', title: 'GenAI & Agents', description: 'Stable Diffusion, LangChain, Autonomous Agents' },
            { monthRange: 'Month 42-44', title: 'MLOps & Cloud', description: 'Docker, Kubernetes, AWS/GCP, Model Monitoring' },
            { monthRange: 'Month 45', title: 'Ethics & Security', description: 'Bias, Fairness, Adversarial Attacks, AI Safety' },
            { monthRange: 'Month 46-48', title: 'Capstone/Startup', description: 'Full-scale product development and pitch' }
        ],
        skills: ['Generative AI', 'LLMs', 'LangChain', 'MLOps', 'Cloud Computing', 'AI Ethics', 'Product Management'],
        handsOn: [
            { title: 'Capstone', items: ['Build a SaaS AI Product', 'Fine-tune a LLM for a specific domain'] },
            { title: 'Deployment', items: ['Deploy a model API to AWS Lambda', 'Set up a CI/CD pipeline for ML'] }
        ],
        career: {
            roles: ['AI Architect', 'MLOps Engineer', 'Lead AI Researcher', 'AI Startup Founder'],
            readiness: 'Industry Leader'
        }
    }
];
