const { MongoClient } = require('mongodb');

const newExperiments = [
    // Physics Experiment
    {
        title: "Virtual Pendulum Lab",
        description: "Study simple and compound pendulums through interactive simulation. Explore period, frequency, and the effects of length and gravity.",
        department: "Physics",
        type: "simulation",
        difficulty: "beginner",
        content: {
            theory: "A simple pendulum consists of a mass suspended by a light string that swings back and forth under the influence of gravity. The period of oscillation depends on the length of the pendulum and the acceleration due to gravity.",
            procedure: "1. Adjust the pendulum length using the slider\n2. Change the mass of the bob\n3. Release the pendulum from different angles\n4. Measure the period of oscillation\n5. Calculate the relationship between length and period",
            simulationUrl: "https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_en.html",
            codeTemplate: `# Python code to calculate pendulum period
import math

def calculate_period(length, gravity=9.81):
    """
    Calculate the period of a simple pendulum
    length: length of pendulum in meters
    gravity: acceleration due to gravity (default: 9.81 m/s²)
    """
    period = 2 * math.pi * math.sqrt(length / gravity)
    return period

# Example usage
length = 1.0  # 1 meter
period = calculate_period(length)
print(f"Period of pendulum: {period:.2f} seconds")`
        },
        duration: 45,
        isLive: true
    },

    // Chemistry Experiment
    {
        title: "Virtual Titration Lab",
        description: "Perform acid-base titrations in a virtual environment. Learn about indicators, endpoints, and calculate concentrations.",
        department: "Chemistry",
        type: "virtual-lab",
        difficulty: "intermediate",
        content: {
            theory: "Titration is a technique where a solution of known concentration (titrant) is used to determine the concentration of an unknown solution. Acid-base titrations use indicators to show the endpoint when the acid and base have reacted completely.",
            procedure: "1. Fill the burette with standard NaOH solution\n2. Add the unknown HCl solution to the flask\n3. Add phenolphthalein indicator\n4. Slowly add NaOH while swirling the flask\n5. Stop when the solution turns pink\n6. Record the volume used and calculate concentration",
            simulationUrl: "https://chemcollective.org/vlab/106",
            codeTemplate: `# Python code to calculate molarity
def calculate_molarity(volume_ml, molarity_naoh, volume_used_ml):
    """
    Calculate the molarity of an acid given the titration data
    volume_ml: volume of acid in mL
    molarity_naoh: molarity of NaOH solution
    volume_used_ml: volume of NaOH used in mL
    """
    moles_naoh = (volume_used_ml / 1000) * molarity_naoh
    molarity_acid = moles_naoh / (volume_ml / 1000)
    return molarity_acid

# Example calculation
acid_volume = 25.0  # mL
naoh_molarity = 0.1  # M
naoh_used = 27.5    # mL
acid_molarity = calculate_molarity(acid_volume, naoh_molarity, naoh_used)
print(f"Acid concentration: {acid_molarity:.3f} M")`
        },
        duration: 60,
        isLive: true
    }
];

async function seedNewSubjects() {
    try {
        const client = await MongoClient.connect('mongodb://localhost:27017');
        const db = client.db('labverse');
        
        // Add new experiments
        await db.collection('experiments').insertMany(newExperiments);
        
        console.log('Added Physics and Chemistry experiments');
        await client.close();
        console.log('Database updated successfully');
    } catch (err) {
        console.error('Error seeding database:', err);
    }
}

seedNewSubjects();