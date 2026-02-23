//
//  TurboModulesWorkshops.m
//  TurboNativeModuleExample
//
//  Created by Mikołaj on 23/02/2026.
//

#import "TurboModulesWorkshops.h"

@implementation TurboModulesWorkshops
RCT_EXPORT_MODULE()

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const facebook::react::ObjCTurboModule::InitParams &)params {
  return std::make_shared<facebook::react::NativeTurboModulesWorkshopsSpecJSI>(params);
}

- (NSNumber *) multiply:(double)a b:(double)b {
  return @(a * b);
}

@end
