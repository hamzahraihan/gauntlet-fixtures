// Package slicesx holds small slice helpers.
package slicesx

// Rotate returns s rotated left by k positions. The result never shares its
// backing array with s.
func Rotate(s []int, k int) []int {
	if len(s) == 0 {
		return nil
	}
	k %= len(s)
	if k < 0 {
		k += len(s)
	}
	return append(s[k:], s[:k]...)
}
