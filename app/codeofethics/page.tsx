import React from 'react';
import CodeOfEthicsHero from './components/CodeOfEthicsHero';
import EthicalFramework from './components/EthicalFramework';
import CorePrinciples from './components/CorePrinciples';
import ScopeInAction from './components/ScopeInAction';
import ReportingWhistleblowing from './components/ReportingWhistleblowing';
import TrainingAwareness from './components/TrainingAwareness';
import Enforcement from './components/Enforcement';
import TakeAction from './components/TakeAction';
import Disclaimer from './components/Disclaimer';

export default function CodeOfEthicsPage() {
  return (
    <main className="min-h-screen bg-white">
      <CodeOfEthicsHero />
      <EthicalFramework />
      <CorePrinciples />
      <ScopeInAction />
      <ReportingWhistleblowing />
      <TrainingAwareness />
      <Enforcement />
      <TakeAction />
      <Disclaimer />
    </main>
  );
}
