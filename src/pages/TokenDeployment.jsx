import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProjects } from '../contexts/ProjectContext';
import TokenConfigForm from '../components/TokenConfigForm';
import CodeSnippet from '../components/CodeSnippet';
import Button from '../components/Button';
import { Rocket, Code, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const TokenDeployment = () => {
  const { id } = useParams();
  const { projects, updateProject } = useProjects();
  const [project, setProject] = useState(projects.find(p => p.projectId === id));
  const [step, setStep] = useState(1); // 1: Config, 2: Review, 3: Deploy, 4: Complete
  const [deploymentData, setDeploymentData] = useState(null);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleConfigSubmit = (formData) => {
    setDeploymentData(formData);
    setStep(2);
  };

  const generateSmartContract = (config) => {
    return `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
${config.mintable ? 'import "@openzeppelin/contracts/access/Ownable.sol";' : ''}

contract ${config.symbol}Token is ERC20${config.mintable ? ', Ownable' : ''} {
    constructor() ERC20("${config.name}", "${config.symbol}") {
        _mint(msg.sender, ${config.totalSupply} * 10**${config.decimals});
    }
    
    function decimals() public pure override returns (uint8) {
        return ${config.decimals};
    }
    ${config.mintable ? `
    
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }` : ''}
    ${config.burnable ? `
    
    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }` : ''}
}`;
  };

  const handleDeploy = async () => {
    setIsDeploying(true);
    setStep(3);

    // Simulate deployment process
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock successful deployment
      const contractData = {
        contractId: Date.now().toString(),
        projectId: id,
        contractAddress: '0x' + Math.random().toString(16).substr(2, 40),
        bytecodeHash: '0x' + Math.random().toString(16).substr(2, 64),
        deploymentTxHash: '0x' + Math.random().toString(16).substr(2, 64),
        chain: project.blockchain
      };

      // Update project with contract data
      updateProject(id, { 
        launchStatus: 'development',
        contractData,
        tokenDetails: deploymentData
      });

      setStep(4);
    } catch (error) {
      console.error('Deployment failed:', error);
    } finally {
      setIsDeploying(false);
    }
  };

  const steps = [
    { number: 1, title: 'Configure Token', description: 'Set token parameters' },
    { number: 2, title: 'Review Contract', description: 'Verify smart contract code' },
    { number: 3, title: 'Deploy', description: 'Deploy to blockchain' },
    { number: 4, title: 'Complete', description: 'Deployment successful' },
  ];

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Token Deployment</h1>
          <p className="text-text-secondary mt-2">
            Deploy your {project?.projectName} token with our no-code solution
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between max-w-2xl">
          {steps.map((s, index) => (
            <div key={s.number} className="flex items-center">
              <div className={`flex flex-col items-center ${index < steps.length - 1 ? 'mr-8' : ''}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                  s.number < step ? 'bg-green-500 border-green-500 text-white' :
                  s.number === step ? 'bg-primary border-primary text-white' :
                  'border-gray-300 text-gray-400'
                }`}>
                  {s.number < step ? <CheckCircle size={20} /> : s.number}
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium text-text-primary">{s.title}</div>
                  <div className="text-xs text-text-secondary">{s.description}</div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-0.5 w-16 ${
                  s.number < step ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="max-w-4xl">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <div className="flex items-center gap-3 mb-6">
                <Code className="text-primary" size={24} />
                <h2 className="text-xl font-semibold text-text-primary">Configure Your Token</h2>
              </div>
              <TokenConfigForm 
                onSubmit={handleConfigSubmit}
                initialData={project?.tokenDetails}
              />
            </motion.div>
          )}

          {step === 2 && deploymentData && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="card">
                <h2 className="text-xl font-semibold text-text-primary mb-4">Review Token Configuration</h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <span className="text-sm text-text-secondary">Token Name</span>
                    <div className="font-medium text-text-primary">{deploymentData.name}</div>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Symbol</span>
                    <div className="font-medium text-text-primary">{deploymentData.symbol}</div>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Total Supply</span>
                    <div className="font-medium text-text-primary">{deploymentData.totalSupply}</div>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Decimals</span>
                    <div className="font-medium text-text-primary">{deploymentData.decimals}</div>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Button variant="primary" onClick={handleDeploy}>
                    <Rocket size={16} className="mr-2" />
                    Deploy Token
                  </Button>
                  <Button variant="secondary" onClick={() => setStep(1)}>
                    Back to Config
                  </Button>
                </div>
              </div>

              <CodeSnippet 
                code={generateSmartContract(deploymentData)}
                language="solidity"
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card text-center py-12"
            >
              <div className="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"></div>
              <h2 className="text-xl font-semibold text-text-primary mb-2">Deploying Your Token</h2>
              <p className="text-text-secondary">Please wait while we deploy your smart contract to the blockchain...</p>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card text-center py-12"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h2 className="text-xl font-semibold text-text-primary mb-2">Deployment Successful!</h2>
              <p className="text-text-secondary mb-6">Your token has been successfully deployed to the blockchain.</p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-text-secondary">Contract Address</span>
                    <span className="text-sm font-mono text-text-primary">0x1234...5678</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-text-secondary">Transaction Hash</span>
                    <span className="text-sm font-mono text-text-primary">0xabcd...ef12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-text-secondary">Network</span>
                    <span className="text-sm text-text-primary capitalize">{project?.blockchain}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <Button variant="primary">
                  View on Etherscan
                </Button>
                <Button variant="secondary">
                  Continue to Marketing
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default TokenDeployment;