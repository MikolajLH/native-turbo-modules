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

- (nonnull NSNumber *) multiply:(double)a b:(double)b {
  return @(a * b);
}

- (nonnull NSString *)passString:(nonnull NSString *)s { 
  NSMutableString* reversed = [NSMutableString stringWithCapacity:[s length]];
  [s enumerateSubstringsInRange:NSMakeRange(0, [s length]) options:(NSStringEnumerationReverse | NSStringEnumerationByComposedCharacterSequences) usingBlock:^(NSString * _Nullable substring, NSRange substringRange, NSRange enclosingRange, BOOL * _Nonnull stop) {
    [reversed appendString:substring];
  }];
  return [NSString stringWithFormat:@"%@ from obj-C", reversed];
}

- (nonnull NSArray<NSNumber *> *)passArray:(nonnull NSArray *)a {
  NSMutableArray* result = [NSMutableArray arrayWithCapacity:a.count];
  for (NSNumber *value in a) {
    const double v = [value doubleValue];
    const double t = v * v;
    [result addObject:@(t)];
  }
  return result;
}

- (nonnull NSDictionary *)passCustomObject:(JS::NativeTurboModulesWorkshops::CustomObject &)o {
  return @{
    @"index": @(o.index() + 1),
    @"data": [NSString stringWithFormat:@"%@ from obj-C", o.data()]
  };
}

- (void)getPromise:(nonnull NSString *)p resolve:(nonnull RCTPromiseResolveBlock)resolve reject:(nonnull RCTPromiseRejectBlock)reject {
  
  if(p.length > 0) {
    resolve([NSString stringWithFormat:@"promise resolved: %@", p]);
  } else {
    reject(@"invalid string", @"the string can't be empty", [NSError errorWithDomain:@"something" code:42 userInfo:nil]);
  }
}

- (void)startOrientationChangedSubscription {
  [[UIDevice currentDevice] beginGeneratingDeviceOrientationNotifications];
  [[NSNotificationCenter defaultCenter]
   addObserver:self selector:@selector(orientationChanged:)
   name:UIDeviceOrientationDidChangeNotification
   object:[UIDevice currentDevice]];
}

- (void)stopOrientationChangedSubscription {
  [[UIDevice currentDevice] endGeneratingDeviceOrientationNotifications];
  [[NSNotificationCenter defaultCenter] removeObserver:self];
}

/*
- (id)init {
  if (self = [super init]) {
    [[UIDevice currentDevice] beginGeneratingDeviceOrientationNotifications];
    [[NSNotificationCenter defaultCenter]
     addObserver:self selector:@selector(orientationChanged:)
     name:UIDeviceOrientationDidChangeNotification
     object:[UIDevice currentDevice]];
  }
  return self;
}
 */

- (void) orientationChanged:(NSNotification *)note {
  [self emitOnScreenOrientation:[self getScreenOrientation]];
}

- (NSString *) getScreenOrientation {
  
  auto orientation = [UIDevice currentDevice].orientation;
  switch (orientation) {
    case UIDeviceOrientationPortrait:
    case UIDeviceOrientationPortraitUpsideDown:
    case UIDeviceOrientationFaceUp:
    case UIDeviceOrientationFaceDown:
      return @"vertical";
    case UIDeviceOrientationLandscapeLeft:
    case UIDeviceOrientationLandscapeRight:
      return @"horizontal";
    default:
      return @"unknown";
  }
}

- (void)passHeavyCalculation:(nonnull RCTResponseSenderBlock)f {
  [NSThread sleepForTimeInterval:3.0];
  f(@[@"obj-C str", @(13), @{@"index": @(4), @"data": @"obj-C data"}]);
}

- (nonnull NSDictionary *)doHeavyCalculation:(JS::NativeTurboModulesWorkshops::CustomObject &)o s:(nonnull NSString *)s n:(double)n {
  [NSThread sleepForTimeInterval:3.0];
  return @{
    @"index": @(o.index() + n),
    @"data": [NSString stringWithFormat:@"%@ %@", o.data(), s]
  };
}

@end
