import type { TurboModule, CodegenTypes } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type CustomObject = {
  index: number;
  data: string;
};

export interface Spec extends TurboModule {
  multiply(a: number, b: number): number;
  passString(s: string): string;
  passArray(a: Array<number>): Array<number>;
  passCustomObject(o: CustomObject): CustomObject;
  getPromise(p: string): Promise<String>;
  startOrientationChangedSubscription(): void;
  stopOrientationChangedSubscription(): void;
  readonly onScreenOrientation: CodegenTypes.EventEmitter<
    'horizontal' | 'vertical' | 'unknown'
  >;
  getScreenOrientation(): 'horizontal' | 'vertical' | 'unknown';
  doHeavyCalculation(o: CustomObject, s: string, n: number): CustomObject;
  passHeavyCalculation(
    f: (s: string, n: number, o: CustomObject) => void,
  ): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('TurboModulesWorkshops');
