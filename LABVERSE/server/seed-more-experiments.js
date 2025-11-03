const { MongoClient } = require('mongodb');

const moreExperiments = [
    // More Physics Experiments
    {
        title: "Wave Optics Simulator",
        description: "Explore interference, diffraction, and polarization of light waves through interactive simulations.",
        department: "Physics",
        type: "simulation",
        difficulty: "intermediate",
        content: {
            theory: "Wave optics studies the behavior of light as electromagnetic waves, including phenomena like interference, diffraction, and polarization. These effects demonstrate the wave nature of light.",
            procedure: "1. Set up virtual optical elements (slits, gratings)\n2. Adjust wavelength and intensity of light\n3. Observe interference patterns\n4. Measure fringe spacing and intensity\n5. Calculate wavelength from diffraction pattern",
            simulationUrl: "https://phet.colorado.edu/sims/html/waves-intro/latest/waves-intro_en.html",
            codeTemplate: `# Python code to calculate diffraction pattern
import numpy as np
import matplotlib.pyplot as plt

def calculate_diffraction(wavelength, slit_width, screen_distance):
    """
    Calculate the intensity pattern for single-slit diffraction
    wavelength: wavelength of light (m)
    slit_width: width of the slit (m)
    screen_distance: distance to screen (m)
    """
    x = np.linspace(-0.01, 0.01, 1000)  # Position on screen
    alpha = (np.pi * slit_width * x) / (wavelength * screen_distance)
    intensity = (np.sin(alpha) / alpha) ** 2
    return x, intensity

# Example calculation
x, I = calculate_diffraction(632.8e-9, 0.1e-3, 1.0)
plt.plot(x*1000, I)  # x in mm
plt.xlabel('Position (mm)')
plt.ylabel('Relative Intensity')`
        },
        duration: 60,
        isLive: true
    },
    {
        title: "Electric Circuits Lab",
        description: "Build and analyze DC and AC circuits, measure voltage, current, and resistance.",
        department: "Physics",
        type: "virtual-lab",
        difficulty: "beginner",
        content: {
            theory: "Electric circuits are paths for electric current flow. Components like resistors, capacitors, and inductors affect current and voltage according to Ohm's law and Kirchhoff's rules.",
            procedure: "1. Create circuit using virtual components\n2. Connect voltmeter and ammeter\n3. Adjust voltage source and resistance\n4. Measure current and voltage\n5. Verify Ohm's law and Kirchhoff's rules",
            simulationUrl: "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_en.html",
            codeTemplate: `# Python code to analyze circuits
def analyze_circuit(voltage, resistances):
    """
    Analyze a series circuit
    voltage: source voltage (V)
    resistances: list of resistance values (Ω)
    """
    total_resistance = sum(resistances)
    current = voltage / total_resistance
    
    voltages = [current * r for r in resistances]
    powers = [current * v for v in voltages]
    
    return {
        'current': current,
        'voltage_drops': voltages,
        'power_dissipated': powers
    }

# Example circuit
V = 12.0  # 12V source
R = [100, 220, 330]  # Resistors in series
result = analyze_circuit(V, R)
print(f"Current: {result['current']:.2f}A")
for i, v in enumerate(result['voltage_drops']):
    print(f"Voltage across R{i+1}: {v:.2f}V")`
        },
        duration: 45,
        isLive: true
    },

    // More Chemistry Experiments
    {
        title: "Molecular 3D Visualizer",
        description: "Visualize and interact with 3D molecular structures, study bonding and geometry.",
        department: "Chemistry",
        type: "simulation",
        difficulty: "intermediate",
        content: {
            theory: "Molecular geometry determines the three-dimensional arrangement of atoms in molecules, which affects their properties and reactions. VSEPR theory helps predict these arrangements.",
            procedure: "1. Select molecules from the database\n2. View 3D structure and rotate\n3. Analyze bond angles and lengths\n4. Compare different molecules\n5. Predict electron geometry",
            simulationUrl: "https://molview.org/",
            codeTemplate: `# Python code to calculate molecular properties
from rdkit import Chem
from rdkit.Chem import AllChem

def analyze_molecule(smiles):
    """
    Analyze molecular properties using RDKit
    smiles: SMILES string of the molecule
    """
    mol = Chem.MolFromSmiles(smiles)
    
    # Generate 3D coordinates
    AllChem.EmbedMolecule(mol)
    AllChem.MMFFOptimizeMolecule(mol)
    
    # Calculate properties
    num_atoms = mol.GetNumAtoms()
    num_bonds = mol.GetNumBonds()
    formula = AllChem.rdMolDescriptors.CalcMolFormula(mol)
    
    return {
        'formula': formula,
        'num_atoms': num_atoms,
        'num_bonds': num_bonds
    }

# Example analysis
water = "O"  # SMILES for water
methane = "C"  # SMILES for methane
print("Water:", analyze_molecule(water))
print("Methane:", analyze_molecule(methane))`
        },
        duration: 50,
        isLive: true
    },
    {
        title: "Chemical Kinetics Lab",
        description: "Study reaction rates and factors affecting chemical kinetics through virtual experiments.",
        department: "Chemistry",
        type: "virtual-lab",
        difficulty: "advanced",
        content: {
            theory: "Chemical kinetics studies the rates of chemical reactions and the factors that affect them, including concentration, temperature, and catalysts.",
            procedure: "1. Select a reaction to study\n2. Set initial concentrations\n3. Adjust temperature and catalyst\n4. Monitor reaction progress\n5. Calculate rate constants",
            simulationUrl: "https://chemcollective.org/activities/vlab/127",
            codeTemplate: `# Python code to analyze reaction kinetics
import numpy as np
from scipy.integrate import odeint

def reaction_rate(concentrations, t, k):
    """
    Define second-order reaction rate
    A + B -> C
    """
    A, B = concentrations
    dAdt = -k * A * B
    dBdt = -k * A * B
    return [dAdt, dBdt]

def simulate_reaction(k, A0, B0, t_span):
    """
    Simulate reaction progress
    k: rate constant
    A0, B0: initial concentrations
    t_span: time points to simulate
    """
    concentrations = odeint(
        reaction_rate,
        [A0, B0],
        t_span,
        args=(k,)
    )
    return concentrations

# Example simulation
k = 0.05  # rate constant
A0 = 1.0  # initial [A]
B0 = 1.0  # initial [B]
t = np.linspace(0, 100, 1000)
result = simulate_reaction(k, A0, B0, t)

# Plot results
import matplotlib.pyplot as plt
plt.plot(t, result[:, 0], label='[A]')
plt.plot(t, result[:, 1], label='[B]')
plt.xlabel('Time')
plt.ylabel('Concentration')
plt.legend()`
        },
        duration: 75,
        isLive: true
    }
];

async function seedMoreExperiments() {
    try {
        const client = await MongoClient.connect('mongodb://localhost:27017');
        const db = client.db('labverse');
        
        // Add new experiments
        const result = await db.collection('experiments').insertMany(moreExperiments);
        
        console.log(`Added ${result.insertedCount} new experiments`);
        await client.close();
        console.log('Database updated successfully');
    } catch (err) {
        console.error('Error seeding database:', err);
    }
}

seedMoreExperiments();