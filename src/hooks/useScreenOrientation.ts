import { useEffect, useState } from 'react';
import NativeTurboModulesWorkshops from '../specs/NativeTurboModulesWorkshops';

export const useScreenOrientation = (): string => {
  const [orientation, setOrientation] = useState<string>(
    NativeTurboModulesWorkshops.getScreenOrientation(),
  );

  useEffect(() => {
    const subscription = NativeTurboModulesWorkshops.onScreenOrientation(o =>
      setOrientation(o),
    );

    return () => {
      subscription.remove();
    };
  }, []);

  return orientation;
};
