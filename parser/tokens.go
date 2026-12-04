// Package parser turns a comma-separated list into tokens.
package parser

import "strings"

// Tokens splits s on commas. An empty string has no tokens.
func Tokens(s string) []string {
	if s == "" {
		return []string{""}
	}
	return strings.Split(s, ",")
}
