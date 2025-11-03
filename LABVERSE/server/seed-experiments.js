const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const sampleExperiments = [
    // CSE Experiments
    {
        title: "Data Structures Visualization",
        description: "Interactive visualization of common data structures like arrays, linked lists, trees, and graphs",
        department: "CSE",
        type: "simulation",
        difficulty: "beginner",
        content: {
            theory: "Data structures are different ways of organizing data to make it easier to work with. Common data structures include arrays, linked lists, trees, and graphs.",
            procedure: "1. Select a data structure from the menu\n2. Use the controls to add, remove, or modify elements\n3. Watch how the data structure changes\n4. Try different operations and observe their complexity",
            simulationUrl: "https://visualgo.net/en",
            codeTemplate: "// Example: Creating a Binary Search Tree\nclass Node {\n    int data;\n    Node left, right;\n\n    public Node(int data) {\n        this.data = data;\n        left = right = null;\n    }\n}"
        },
        duration: 45,
        isLive: true
    },
    {
        title: "Networking Protocol Simulator",
        description: "Learn how TCP/IP and other networking protocols work through interactive simulations",
        department: "CSE",
        type: "virtual-lab",
        difficulty: "intermediate",
        content: {
            theory: "Computer networks use protocols to establish communication between devices. TCP/IP is the fundamental protocol suite of the Internet.",
            procedure: "1. Configure network settings\n2. Start packet transmission\n3. Observe packet flow and protocol behavior\n4. Analyze network performance",
            simulationUrl: "https://netacad.com/courses/packet-tracer",
            codeTemplate: "// Socket Programming Example\nSocket socket = new Socket('localhost', 8080);\nDataOutputStream out = new DataOutputStream(socket.getOutputStream());"
        },
        duration: 60,
        isLive: true
    },

    // ECE Experiments
    {
        title: "Digital Circuit Designer",
        description: "Design and simulate digital logic circuits with gates, flip-flops, and counters",
        department: "ECE",
        type: "simulation",
        difficulty: "beginner",
        content: {
            theory: "Digital circuits are the foundation of modern electronics, using logic gates to process binary signals (0s and 1s).",
            procedure: "1. Drag and drop logic gates\n2. Connect components\n3. Set input values\n4. Run simulation and observe outputs",
            simulationUrl: "https://www.circuitlab.com/",
            codeTemplate: "// VHDL Example\nentity AND_Gate is\n    Port ( A : in STD_LOGIC;\n           B : in STD_LOGIC;\n           Y : out STD_LOGIC);\nend AND_Gate;"
        },
        duration: 45,
        isLive: true
    },
    {
        title: "Signal Processing Lab",
        description: "Analyze and process various signals using Fourier transforms and filters",
        department: "ECE",
        type: "virtual-lab",
        difficulty: "advanced",
        content: {
            theory: "Signal processing involves analyzing and modifying signals using mathematical techniques like Fourier transforms and digital filters.",
            procedure: "1. Load sample signals\n2. Apply different transforms\n3. Design and apply filters\n4. Analyze results in time and frequency domains",
            simulationUrl: "https://dsp.jpnrings.com/",
            codeTemplate: "% MATLAB Signal Processing\nx = 0:0.1:10;\ny = sin(x) + 0.5*randn(size(x));\nY = fft(y);\nplot(abs(Y));"
        },
        duration: 75,
        isLive: true
    },

    // AI&DS Experiments
    {
        title: "Neural Network Playground",
        description: "Build and train neural networks for classification and regression tasks",
        department: "AI&DS",
        type: "simulation",
        difficulty: "intermediate",
        content: {
            theory: "Neural networks are computing systems inspired by biological neural networks, capable of learning from examples through backpropagation.",
            procedure: "1. Choose a dataset\n2. Design network architecture\n3. Set hyperparameters\n4. Train and evaluate the model",
            simulationUrl: "https://playground.tensorflow.org/",
            codeTemplate: "# Python TensorFlow Example\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Dense(64, activation='relu'),\n    tf.keras.layers.Dense(10, activation='softmax')\n])"
        },
        duration: 60,
        isLive: true
    },
    {
        title: "Machine Learning Model Evaluation",
        description: "Learn to evaluate ML models using different metrics and validation techniques",
        department: "AI&DS",
        type: "virtual-lab",
        difficulty: "advanced",
        content: {
            theory: "Model evaluation is crucial in machine learning to assess performance and prevent overfitting using metrics like accuracy, precision, recall, and F1-score.",
            procedure: "1. Load prepared datasets\n2. Train different models\n3. Calculate evaluation metrics\n4. Compare model performances",
            simulationUrl: "https://scikit-learn.org/stable/auto_examples/",
            codeTemplate: "from sklearn.metrics import accuracy_score, precision_recall_fscore_support\n\ny_pred = model.predict(X_test)\naccuracy = accuracy_score(y_test, y_pred)"
        },
        duration: 90,
        isLive: true
    }
];

async function seedExperiments() {
    try {
        const client = await MongoClient.connect('mongodb://localhost:27017');
        const db = client.db('labverse');

        // Create admin user if doesn't exist
        const adminExists = await db.collection('users').findOne({ role: 'admin' });
        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            
            await db.collection('users').insertOne({
                userId: 'admin',
                password: hashedPassword,
                name: 'System Admin',
                role: 'admin',
                approved: true
            });
            console.log('Created admin account');
        }

        // Add sample experiments
        await db.collection('experiments').deleteMany({}); // Clear existing experiments
        await db.collection('experiments').insertMany(sampleExperiments);
        
        console.log('Added sample experiments');
        await client.close();
        console.log('Database seeded successfully');
    } catch (err) {
        console.error('Error seeding database:', err);
    }
}

seedExperiments();