#!/usr/bin/env bash
# Temporary x86_64 Linux worker only. Do not require a system-wide install.
set -euo pipefail
jdk="${JAVA_HOME_21_X64:-/usr/lib/jvm/java-21-openjdk-amd64}"
if [[ ! -x "$jdk/bin/javac" ]]; then
  jdk=$(mktemp -d)
  url='https://github.com/adoptium/temurin21-binaries/releases/download/jdk-21.0.13.1%2B2/OpenJDK21U-jdk_x64_linux_hotspot_21.0.13.1_2.tar.gz'
  digest=bb8a93f9ae6e7a693b2b721e85dbeff26ae1a77447985a8d7afcdd9c7cf6222e
  curl --fail --location --silent --show-error --retry 2 --max-time 240 "$url" -o "$jdk/archive.tar.gz"
  printf '%s  %s\n' "$digest" "$jdk/archive.tar.gz" | sha256sum --check -
  tar xzf "$jdk/archive.tar.gz" --strip-components=1 -C "$jdk"
fi
"$jdk/bin/javac" -version | grep -E '^javac 21([.]|$)'
# Gradle's launcher can use the worker default. Compile in a JDK 21 daemon.
printf '\norg.gradle.java.home=%s\n' "$jdk" >> android/gradle.properties
chmod +x android/gradlew
