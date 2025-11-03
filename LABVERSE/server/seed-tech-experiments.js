const { MongoClient } = require('mongodb');

const techExperiments = [
    // CSE Experiments
    {
        title: "Network Protocol Analyzer",
        description: "Analyze network traffic, protocols, and packet flow using Wireshark simulation.",
        department: "CSE",
        type: "virtual-lab",
        difficulty: "intermediate",
        content: {
            theory: "Network protocols govern communication between devices. Understanding packet analysis helps in troubleshooting network issues and securing communications.",
            procedure: "1. Start packet capture\n2. Generate network traffic\n3. Analyze TCP/IP packets\n4. Filter packets by protocol\n5. Examine packet headers and payload",
            simulationUrl: "https://gaia.cs.umass.edu/kurose_ross/wireshark.php",
            codeTemplate: `# Python code for basic packet analysis
from scapy.all import *

def analyze_packet(packet):
    """
    Analyze network packets
    """
    if IP in packet:
        src_ip = packet[IP].src
        dst_ip = packet[IP].dst
        proto = packet[IP].proto
        
        print(f"Source IP: {src_ip}")
        print(f"Destination IP: {dst_ip}")
        print(f"Protocol: {proto}")
        
        if TCP in packet:
            src_port = packet[TCP].sport
            dst_port = packet[TCP].dport
            print(f"TCP Source Port: {src_port}")
            print(f"TCP Destination Port: {dst_port}")

# Example usage
packets = sniff(count=10)
for packet in packets:
    analyze_packet(packet)`
        },
        duration: 60,
        isLive: true
    },
    {
        title: "Operating Systems Simulator",
        description: "Simulate OS concepts like process scheduling, memory management, and file systems.",
        department: "CSE",
        type: "simulation",
        difficulty: "advanced",
        content: {
            theory: "Operating Systems manage computer hardware and software resources. Key concepts include process management, memory allocation, and file system operations.",
            procedure: "1. Configure system parameters\n2. Create processes and set priorities\n3. Observe scheduling algorithms\n4. Monitor memory allocation\n5. Analyze performance metrics",
            simulationUrl: "https://www.os-sim.com/",
            codeTemplate: `# Python code for process scheduling simulation
class Process:
    def __init__(self, pid, burst_time, arrival_time):
        self.pid = pid
        self.burst_time = burst_time
        self.arrival_time = arrival_time
        self.completion_time = 0
        self.waiting_time = 0
        self.turnaround_time = 0

def round_robin_scheduler(processes, time_quantum):
    """
    Simulate Round Robin scheduling
    """
    time = 0
    remaining_bt = [p.burst_time for p in processes]
    
    while True:
        done = True
        for i in range(len(processes)):
            if remaining_bt[i] > 0:
                done = False
                if remaining_bt[i] > time_quantum:
                    time += time_quantum
                    remaining_bt[i] -= time_quantum
                else:
                    time += remaining_bt[i]
                    processes[i].completion_time = time
                    remaining_bt[i] = 0
        
        if done:
            break
    
    # Calculate waiting and turnaround times
    for p in processes:
        p.turnaround_time = p.completion_time - p.arrival_time
        p.waiting_time = p.turnaround_time - p.burst_time

# Example usage
processes = [
    Process(1, 10, 0),
    Process(2, 5, 1),
    Process(3, 8, 2)
]
round_robin_scheduler(processes, time_quantum=2)`
        },
        duration: 75,
        isLive: true
    },

    // ECE Experiments
    {
        title: "Digital Signal Processing Lab",
        description: "Process and analyze digital signals, implement filters, and study frequency domain analysis.",
        department: "ECE",
        type: "virtual-lab",
        difficulty: "advanced",
        content: {
            theory: "Digital Signal Processing involves analyzing and modifying discrete-time signals. Common operations include filtering, convolution, and Fourier analysis.",
            procedure: "1. Generate test signals\n2. Apply digital filters\n3. Perform FFT analysis\n4. Visualize results\n5. Compare different filtering methods",
            simulationUrl: "https://dsplab.ee.com/",
            codeTemplate: `# Python code for DSP operations
import numpy as np
from scipy import signal
import matplotlib.pyplot as plt

def analyze_signal(t, signal_data, sampling_rate):
    """
    Perform basic signal analysis
    """
    # Time domain plot
    plt.subplot(3,1,1)
    plt.plot(t, signal_data)
    plt.title('Time Domain')
    
    # Frequency domain analysis
    freq = np.fft.fftfreq(len(t), 1/sampling_rate)
    fft_data = np.fft.fft(signal_data)
    plt.subplot(3,1,2)
    plt.plot(freq, np.abs(fft_data))
    plt.title('Frequency Domain')
    
    # Design and apply filter
    nyq = sampling_rate * 0.5
    cutoff = 30.0
    b, a = signal.butter(4, cutoff/nyq)
    filtered = signal.filtfilt(b, a, signal_data)
    plt.subplot(3,1,3)
    plt.plot(t, filtered)
    plt.title('Filtered Signal')
    
    plt.tight_layout()
    plt.show()

# Example usage
t = np.linspace(0, 1, 1000)
signal_data = np.sin(2*np.pi*10*t) + np.sin(2*np.pi*50*t)
analyze_signal(t, signal_data, 1000)`
        },
        duration: 90,
        isLive: true
    },
    {
        title: "VLSI Design Simulator",
        description: "Design and simulate digital circuits at the VLSI level using industry-standard tools.",
        department: "ECE",
        type: "simulation",
        difficulty: "advanced",
        content: {
            theory: "VLSI (Very Large Scale Integration) involves designing integrated circuits by combining thousands of transistors into a single chip.",
            procedure: "1. Create circuit schematic\n2. Design layout\n3. Run DRC checks\n4. Perform timing analysis\n5. Generate fabrication files",
            simulationUrl: "https://www.vlsilab.com/",
            codeTemplate: `// Verilog code for a simple ALU
module alu(
    input [3:0] a, b,
    input [2:0] op,
    output reg [7:0] result
);

always @(*) begin
    case(op)
        3'b000: result = a + b;    // Addition
        3'b001: result = a - b;    // Subtraction
        3'b010: result = a * b;    // Multiplication
        3'b011: result = a & b;    // AND
        3'b100: result = a | b;    // OR
        3'b101: result = ~a;       // NOT
        3'b110: result = a ^ b;    // XOR
        default: result = 8'b0;
    endcase
end
endmodule

// Testbench
module alu_tb;
reg [3:0] a, b;
reg [2:0] op;
wire [7:0] result;

alu dut(a, b, op);

initial begin
    a = 4'b1010;
    b = 4'b0110;
    op = 3'b000;
    #10;
    // Test different operations...
end
endmodule`
        },
        duration: 120,
        isLive: true
    },

    // AI&DS Experiments
    {
        title: "Deep Learning Vision Lab",
        description: "Train and evaluate deep learning models for computer vision tasks using PyTorch.",
        department: "AI&DS",
        type: "virtual-lab",
        difficulty: "advanced",
        content: {
            theory: "Deep Learning models, particularly Convolutional Neural Networks (CNNs), have revolutionized computer vision tasks like image classification and object detection.",
            procedure: "1. Prepare image dataset\n2. Design CNN architecture\n3. Train the model\n4. Evaluate performance\n5. Visualize results and feature maps",
            simulationUrl: "https://playground.tensorflow.org/",
            codeTemplate: `import torch
import torch.nn as nn
import torchvision.transforms as transforms

class SimpleCNN(nn.Module):
    def __init__(self, num_classes):
        super(SimpleCNN, self).__init__()
        self.conv1 = nn.Conv2d(3, 32, 3)
        self.pool = nn.MaxPool2d(2, 2)
        self.conv2 = nn.Conv2d(32, 64, 3)
        self.fc1 = nn.Linear(64 * 6 * 6, 512)
        self.fc2 = nn.Linear(512, num_classes)
        self.relu = nn.ReLU()

    def forward(self, x):
        x = self.pool(self.relu(self.conv1(x)))
        x = self.pool(self.relu(self.conv2(x)))
        x = x.view(-1, 64 * 6 * 6)
        x = self.relu(self.fc1(x))
        x = self.fc2(x)
        return x

def train_model(model, train_loader, criterion, optimizer, num_epochs):
    for epoch in range(num_epochs):
        for inputs, labels in train_loader:
            optimizer.zero_grad()
            outputs = model(inputs)
            loss = criterion(outputs, labels)
            loss.backward()
            optimizer.step()
    return model

# Example usage
model = SimpleCNN(num_classes=10)
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters())
# train_model(model, train_loader, criterion, optimizer, num_epochs=10)`
        },
        duration: 90,
        isLive: true
    },
    {
        title: "Natural Language Processing Lab",
        description: "Explore NLP techniques including text classification, sentiment analysis, and language generation.",
        department: "AI&DS",
        type: "simulation",
        difficulty: "intermediate",
        content: {
            theory: "Natural Language Processing combines linguistics and machine learning to enable computers to understand, interpret, and generate human language.",
            procedure: "1. Preprocess text data\n2. Build word embeddings\n3. Train classification model\n4. Evaluate performance\n5. Generate text samples",
            simulationUrl: "https://nlp-lab.ai/",
            codeTemplate: `import torch
import torch.nn as nn
from transformers import BertTokenizer, BertForSequenceClassification

def sentiment_analyzer(text):
    """
    Analyze sentiment of text using BERT
    """
    # Load pre-trained model and tokenizer
    tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
    model = BertForSequenceClassification.from_pretrained(
        'bert-base-uncased',
        num_labels=2
    )
    
    # Tokenize and encode text
    inputs = tokenizer(
        text,
        padding=True,
        truncation=True,
        return_tensors="pt"
    )
    
    # Get prediction
    outputs = model(**inputs)
    predictions = torch.nn.functional.softmax(outputs.logits, dim=-1)
    
    return {
        'positive': predictions[0][1].item(),
        'negative': predictions[0][0].item()
    }

# Example text generation with GPT-2
from transformers import GPT2LMHeadModel, GPT2Tokenizer

def generate_text(prompt, max_length=100):
    """
    Generate text continuation using GPT-2
    """
    tokenizer = GPT2Tokenizer.from_pretrained('gpt2')
    model = GPT2LMHeadModel.from_pretrained('gpt2')
    
    inputs = tokenizer.encode(prompt, return_tensors='pt')
    outputs = model.generate(
        inputs,
        max_length=max_length,
        num_return_sequences=1,
        temperature=0.7,
        do_sample=True
    )
    
    return tokenizer.decode(outputs[0], skip_special_tokens=True)

# Example usage
text = "This product is amazing and works perfectly!"
sentiment = sentiment_analyzer(text)
print(f"Sentiment: {sentiment}")

prompt = "The future of artificial intelligence"
generated = generate_text(prompt)
print(f"Generated text: {generated}")`
        },
        duration: 60,
        isLive: true
    }
];

async function seedTechExperiments() {
    try {
        const client = await MongoClient.connect('mongodb://localhost:27017');
        const db = client.db('labverse');
        
        // Add new experiments
        const result = await db.collection('experiments').insertMany(techExperiments);
        
        console.log(`Added ${result.insertedCount} new tech experiments`);
        await client.close();
        console.log('Database updated successfully');
    } catch (err) {
        console.error('Error seeding database:', err);
    }
}

seedTechExperiments();