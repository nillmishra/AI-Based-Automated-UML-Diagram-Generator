const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// System prompts for different diagram types
const DIAGRAM_PROMPTS = {
  class: `You are a UML expert. Convert the user's description into a Mermaid.js class diagram.
Use proper Mermaid classDiagram syntax with:
- Classes with attributes and methods (use + for public, - for private, # for protected)
- Relationships: inheritance (--|>), composition (*--), aggregation (o--), association (-->), dependency (..>)
- Proper data types
Return ONLY the Mermaid code, no explanations.`,

  sequence: `You are a UML expert. Convert the user's description into a Mermaid.js sequence diagram.
Use proper Mermaid sequenceDiagram syntax with:
- Participants and actors
- Messages (->>), responses (-->>), self-messages
- Activation/deactivation
- Alt/opt/loop/par blocks where appropriate
- Notes where helpful
Return ONLY the Mermaid code, no explanations.`,

  usecase: `You are a UML expert. Convert the user's description into a Mermaid.js use case diagram.
Since Mermaid doesn't have native use case support, represent it as a flowchart that clearly shows:
- Actors (in rounded boxes)
- Use cases (in stadium-shaped boxes)  
- System boundary (in a subgraph)
- Include/extend relationships with labels
Return ONLY the Mermaid code, no explanations.`,

  activity: `You are a UML expert. Convert the user's description into a Mermaid.js flowchart that represents an activity diagram.
Use flowchart TD syntax with:
- Start and end nodes (circles)
- Actions (rectangles)
- Decision points (diamonds/rhombus)
- Fork/join bars where needed
- Swim lanes using subgraphs if multiple actors
Return ONLY the Mermaid code, no explanations.`,

  state: `You are a UML expert. Convert the user's description into a Mermaid.js state diagram.
Use proper Mermaid stateDiagram-v2 syntax with:
- States and transitions
- Start ([*]) and end ([*]) states
- Composite/nested states
- Fork and join
- Notes where helpful
- Guard conditions on transitions
Return ONLY the Mermaid code, no explanations.`,

  er: `You are a database expert. Convert the user's description into a Mermaid.js ER diagram.
Use proper Mermaid erDiagram syntax with:
- Entities with attributes and types
- Relationships with cardinality (||--o{, }|--|{, etc.)
- Primary keys (PK), foreign keys (FK)
- Proper relationship labels
Return ONLY the Mermaid code, no explanations.`,

  flowchart: `You are a diagram expert. Convert the user's description into a Mermaid.js flowchart.
Use proper Mermaid flowchart syntax with:
- Clear node shapes (rectangles, diamonds, circles, etc.)
- Labeled connections
- Subgraphs for grouping
- Proper flow direction (TD, LR, etc.)
Return ONLY the Mermaid code, no explanations.`,

  component: `You are a UML expert. Convert the user's description into a Mermaid.js diagram representing a component diagram.
Use flowchart syntax with subgraphs to represent:
- Components (in boxes)
- Interfaces (small circles or labeled connections)
- Dependencies (dotted arrows)
- Packages/subsystems (subgraphs)
Return ONLY the Mermaid code, no explanations.`,

  deployment: `You are a UML expert. Convert the user's description into a Mermaid.js diagram representing a deployment diagram.
Use flowchart syntax with subgraphs to represent:
- Nodes/servers (subgraphs with labels)
- Artifacts/components deployed on nodes
- Communication paths between nodes
- Device types
Return ONLY the Mermaid code, no explanations.`,

  gantt: `You are a project planning expert. Convert the user's description into a Mermaid.js Gantt chart.
Use proper Mermaid gantt syntax with:
- Title
- Date format
- Sections for grouping tasks
- Tasks with durations, dependencies
- Milestones where appropriate
Return ONLY the Mermaid code, no explanations.`,

  pie: `You are a data visualization expert. Convert the user's description into a Mermaid.js pie chart.
Use proper Mermaid pie syntax with:
- Title
- Labeled sections with values
Return ONLY the Mermaid code, no explanations.`,

  mindmap: `You are a diagram expert. Convert the user's description into a Mermaid.js mindmap.
Use proper Mermaid mindmap syntax with:
- Root topic
- Branches and sub-branches
- Proper indentation
Return ONLY the Mermaid code, no explanations.`,

  git: `You are a Git expert. Convert the user's description into a Mermaid.js gitgraph diagram.
Use proper Mermaid gitGraph syntax with:
- Commits
- Branches
- Merges
- Cherry-picks if mentioned
Return ONLY the Mermaid code, no explanations.`,

  object: `You are a UML expert. Convert the user's description into a Mermaid.js class diagram that represents an object diagram.
Show specific instances with:
- Object names and their class (objectName : ClassName)
- Specific attribute values
- Links between objects
Return ONLY the Mermaid code, no explanations.`
};

const generateDiagram = async (inputText, diagramType, additionalContext = '') => {
  const startTime = Date.now();

  const systemPrompt = DIAGRAM_PROMPTS[diagramType] || DIAGRAM_PROMPTS.flowchart;

  const userMessage = additionalContext 
    ? `${inputText}\n\nAdditional context: ${additionalContext}`
    : inputText;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.3,
      max_tokens: 2000,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0,
    });

    const generatedCode = response.choices[0].message.content.trim();
    
    // Clean the response - remove markdown code blocks if present
    let cleanCode = generatedCode;
    if (cleanCode.startsWith('```mermaid')) {
      cleanCode = cleanCode.replace(/^```mermaid\n?/, '').replace(/\n?```$/, '');
    } else if (cleanCode.startsWith('```')) {
      cleanCode = cleanCode.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
    }

    const generationTime = Date.now() - startTime;

    return {
      mermaidCode: cleanCode.trim(),
      tokensUsed: response.usage?.total_tokens || 0,
      generationTime,
      model: 'gpt-3.5-turbo'
    };
  } catch (error) {
    console.error('AI Service Error:', error);
    
    if (error.status === 429) {
      throw new Error('AI rate limit exceeded. Please try again in a moment.');
    }
    if (error.status === 401) {
      throw new Error('AI service authentication failed. Check API key.');
    }
    
    throw new Error(`AI generation failed: ${error.message}`);
  }
};

const refineDiagram = async (currentCode, refinementInstructions, diagramType) => {
  const startTime = Date.now();

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a Mermaid.js diagram expert. The user has an existing ${diagramType} diagram and wants modifications. Apply the requested changes to the existing Mermaid code. Return ONLY the modified Mermaid code, no explanations.`
        },
        {
          role: 'user',
          content: `Current Mermaid diagram code:\n\`\`\`\n${currentCode}\n\`\`\`\n\nRequested changes: ${refinementInstructions}`
        }
      ],
      temperature: 0.2,
      max_tokens: 2000,
    });

    let cleanCode = response.choices[0].message.content.trim();
    if (cleanCode.startsWith('```mermaid')) {
      cleanCode = cleanCode.replace(/^```mermaid\n?/, '').replace(/\n?```$/, '');
    } else if (cleanCode.startsWith('```')) {
      cleanCode = cleanCode.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
    }

    return {
      mermaidCode: cleanCode.trim(),
      tokensUsed: response.usage?.total_tokens || 0,
      generationTime: Date.now() - startTime,
      model: 'gpt-3.5-turbo'
    };
  } catch (error) {
    console.error('AI Refinement Error:', error);
    throw new Error(`AI refinement failed: ${error.message}`);
  }
};

const analyzeCode = async (codeSnippet, language) => {
  const startTime = Date.now();

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a software architecture expert. Analyze the provided ${language} code and generate a Mermaid.js class diagram showing the classes, interfaces, their attributes, methods, and relationships. Return ONLY the Mermaid code.`
        },
        {
          role: 'user',
          content: codeSnippet
        }
      ],
      temperature: 0.2,
      max_tokens: 3000,
    });

    let cleanCode = response.choices[0].message.content.trim();
    if (cleanCode.startsWith('```mermaid')) {
      cleanCode = cleanCode.replace(/^```mermaid\n?/, '').replace(/\n?```$/, '');
    } else if (cleanCode.startsWith('```')) {
      cleanCode = cleanCode.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
    }

    return {
      mermaidCode: cleanCode.trim(),
      tokensUsed: response.usage?.total_tokens || 0,
      generationTime: Date.now() - startTime,
      model: 'gpt-3.5-turbo'
    };
  } catch (error) {
    console.error('Code Analysis Error:', error);
    throw new Error(`Code analysis failed: ${error.message}`);
  }
};

module.exports = { generateDiagram, refineDiagram, analyzeCode };